import type { AtlassianClient } from '../chains/atlassian';
import {
  buildSingleWorkItemChain,
  loadEffectiveSettings,
  loadReleaseOverview,
} from '../chains/build';
import { releaseScopeId, validateReleaseScope } from '../chains/scope';
import type { TwgClient } from '../chains/twg';
import type { Db } from '../db/db';
import { chainRepo, gapRepo, snapshotRepo } from '../db/repos';
import {
  AppError,
  DISCLAIMER,
  type CoverageSummaryDTO,
  type FrameworkId,
  type GapDTO,
  type GapStatus,
  type ReleaseScopeInput,
  type RuleId,
  type Severity,
  type SnapshotDTO,
  type TraceLinkDTO,
} from '../shared/types';
import { toSnapshotDTO } from '../snapshot/service';

/**
 * Lane D: Rovo "Audit Assistant" action handlers (`docs/data-contract.md`).
 *
 * - `find-gaps`: reads stored gaps and filters to work items visible to the invoking user (`asUser`).
 * - `explain-chain`: reads or refreshes a single work item's chain (`asUser`) and summarises links in plain language.
 * - `coverage-summary`: returns stored coverage metrics + latest snapshot + mandatory evidence disclaimer.
 */

export const AUDIT_ASSISTANT_PROMPT = `You are the Evyplex Audit Assistant for software teams in regulated industries.
Answer questions about change-management evidence chains, open gaps, accepted risks, and frozen snapshots using only the find-gaps, explain-chain, and coverage-summary actions.
Rules you must follow in every response:
1. Cite specific Jira work item keys, rule IDs (R-REQ, R-PR, R-REVIEW, R-BUILD, R-DEPLOY, R-APPROVAL, R-WINDOW, R-TEST-EVIDENCE), and evidence links returned by the actions.
2. Never claim that a team, release, or system is "compliant" or "certified". State coverage against configured evidence rules and remind users that Evyplex does not replace an auditor's judgement.
3. If a link status is "no_access", explain that the user lacks access to that source rather than calling the evidence missing.`;

export interface RovoDeps {
  db: Db;
  atlassian: AtlassianClient;
  twg: TwgClient;
  now?: () => string;
}

export interface FindGapsInput {
  projectKey: string;
  fixVersion?: string;
  periodStart?: string;
  periodEnd?: string;
  frameworkId?: FrameworkId;
  ruleId?: RuleId;
  severity?: Severity;
  status?: GapStatus;
}

export interface FindGapsOutput {
  total: number;
  gaps: Array<{
    workItemKey: string;
    ruleId: RuleId;
    severity: Severity;
    status: GapStatus;
    reason: string;
    ownerAccountId?: string;
    issueUrl: string;
  }>;
  disclaimer: string;
}

async function resolveScopeFromQuery(
  db: Db,
  input: {
    projectKey: string;
    fixVersion?: string;
    periodStart?: string;
    periodEnd?: string;
    frameworkId?: FrameworkId;
  },
): Promise<ReleaseScopeInput> {
  const settings = await loadEffectiveSettings(db, input.projectKey);
  return validateReleaseScope({
    projectKey: input.projectKey,
    fixVersion: input.fixVersion,
    periodStart: input.periodStart,
    periodEnd: input.periodEnd,
    frameworkId: input.frameworkId ?? settings.defaultFrameworkId,
  });
}

export async function findGapsAction(deps: RovoDeps, input: FindGapsInput): Promise<FindGapsOutput> {
  const scope = await resolveScopeFromQuery(deps.db, input);
  const releaseId = releaseScopeId(scope);

  const storedGaps = await gapRepo.listByRelease(deps.db, releaseId, {
    ruleId: input.ruleId,
    severity: input.severity,
    status: input.status ?? 'open',
  });

  const uniqueKeys = [...new Set(storedGaps.map((g) => g.workItemKey))];
  const visibleKeys = await deps.atlassian.filterVisibleWorkItems(uniqueKeys);

  // Resolve issue URLs from stored work_item links where available
  const chains = await chainRepo.listByRelease(deps.db, releaseId);
  const urlByKey = new Map<string, string>();
  for (const c of chains) {
    const wiLink = c.links.find((l) => l.type === 'work_item');
    if (wiLink?.evidenceUrl) urlByKey.set(c.workItemKey, wiLink.evidenceUrl);
  }

  const visibleGaps = storedGaps
    .filter((g) => visibleKeys.has(g.workItemKey))
    .map((g) => ({
      workItemKey: g.workItemKey,
      ruleId: g.ruleId,
      severity: g.severity,
      status: g.status,
      reason: g.reason,
      ownerAccountId: g.ownerAccountId,
      issueUrl: urlByKey.get(g.workItemKey) ?? `/browse/${encodeURIComponent(g.workItemKey)}`,
    }));

  return {
    total: visibleGaps.length,
    gaps: visibleGaps,
    disclaimer: DISCLAIMER,
  };
}

export interface ExplainChainInput {
  workItemKey: string;
  frameworkId?: FrameworkId;
}

export interface ExplainChainOutput {
  workItemKey: string;
  completeness: number;
  links: TraceLinkDTO[];
  openGaps: GapDTO[];
  plainSummary: string;
  disclaimer: string;
}

export async function explainChainAction(
  deps: RovoDeps,
  input: ExplainChainInput,
  actorAccountId = 'rovo-user',
): Promise<ExplainChainOutput> {
  if (!input.workItemKey || typeof input.workItemKey !== 'string') {
    throw new AppError('VALIDATION_ERROR', 'workItemKey is required', 'workItemKey');
  }

  // Enforce Jira view permission first via getWorkItem / filterVisibleWorkItems
  const key = input.workItemKey.trim().toUpperCase();
  const visible = await deps.atlassian.filterVisibleWorkItems([key]);
  if (!visible.has(key)) {
    throw new AppError('PERMISSION_DENIED', `You do not have permission to view ${key}`);
  }

  const chain = await buildSingleWorkItemChain(
    {
      db: deps.db,
      atlassian: deps.atlassian,
      twg: deps.twg,
      now: deps.now,
    },
    {
      workItemKey: key,
      frameworkId: input.frameworkId,
      refresh: false,
      persist: true,
      actorAccountId,
    },
  );

  const openGaps = chain.gaps.filter((g) => g.status === 'open');
  const acceptedRisks = chain.gaps.filter((g) => g.status === 'accepted_risk');
  const linkSummary = chain.links
    .map((l) => `${l.type}=${l.status}${l.ref && l.ref !== 'none' ? `(${l.ref})` : ''}`)
    .join(', ');

  const pct = Math.round(chain.completeness * 100);
  const gapPart =
    openGaps.length === 0
      ? 'No open gaps against configured rules.'
      : `${openGaps.length} open gap(s): ${openGaps.map((g) => `${g.ruleId} [${g.severity}] — ${g.reason}`).join('; ')}.`;
  const riskPart =
    acceptedRisks.length > 0
      ? ` ${acceptedRisks.length} accepted risk(s) on record.`
      : '';

  return {
    workItemKey: chain.workItemKey,
    completeness: chain.completeness,
    links: chain.links,
    openGaps,
    plainSummary: `${chain.workItemKey} (${chain.summary}): ${pct}% rule completeness [${linkSummary}]. ${gapPart}${riskPart}`,
    disclaimer: DISCLAIMER,
  };
}

export interface CoverageSummaryInput {
  projectKey: string;
  fixVersion?: string;
  periodStart?: string;
  periodEnd?: string;
  frameworkId?: FrameworkId;
}

export interface CoverageSummaryOutput {
  coverage: CoverageSummaryDTO;
  latestSnapshot?: SnapshotDTO;
  disclaimer: string;
}

export async function coverageSummaryAction(
  deps: RovoDeps,
  input: CoverageSummaryInput,
): Promise<CoverageSummaryOutput> {
  const scope = await resolveScopeFromQuery(deps.db, input);
  const overview = await loadReleaseOverview(deps.db, scope);
  const latest = await snapshotRepo.latestByRelease(deps.db, overview.releaseId);
  const pubs = latest ? await snapshotRepo.latestPublications(deps.db, [latest.id]) : new Map();

  return {
    coverage: overview.coverage,
    latestSnapshot: latest ? toSnapshotDTO(latest, pubs.get(latest.id)?.pageUrl) : undefined,
    disclaimer: DISCLAIMER,
  };
}
