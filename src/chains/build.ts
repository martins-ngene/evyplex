import type { Db } from '../db/db';
import {
  chainRepo,
  gapRepo,
  releaseRepo,
  ruleOverridesRepo,
  settingsRepo,
  type ChainRecord,
} from '../db/repos';
import { completeness, computeCoverage } from '../rules/coverage';
import type { ChainEvidence } from '../rules/evidence';
import { resolveRuleConfigs } from '../rules/frameworks';
import { isBlocking, reconcileGaps, toGapDTO, type GapRecord } from '../rules/gaps';
import { evaluateChain, type RuleConfig, type RuleContext } from '../rules/rules';
import type {
  CoverageSummaryDTO,
  FrameworkId,
  ReleaseScopeInput,
  Settings,
  TraceChainDTO,
} from '../shared/types';
import type { AtlassianClient, JiraWorkItemData } from './atlassian';
import { buildTraceLinks } from './links';
import {
  chainIdFor,
  decodeBatchCursorFull,
  encodeBatchCursor,
  releaseScopeId,
  validateReleaseScope,
} from './scope';
import { fetchTwgEvidenceForWorkItems, type TwgClient, type TwgWorkItemBundle } from './twg';

export const MAX_BATCH_SIZE = 10;
export const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000;

export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  defaultFrameworkId: 'soc2-cc8',
  requirementSource: { mode: 'confluence_space', value: 'PAYREQ' },
  prodEnvironmentName: 'production',
  approvalSource: 'jira_approval',
};

export async function loadEffectiveSettings(db: Db, projectKey?: string): Promise<Settings> {
  if (projectKey) {
    const projectScoped = await settingsRepo.get(db, `project:${projectKey.toUpperCase()}`);
    if (projectScoped) return projectScoped;
  }
  return (await settingsRepo.get(db, 'global')) ?? DEFAULT_SETTINGS;
}

export async function loadEffectiveRules(db: Db, frameworkId: FrameworkId): Promise<RuleConfig[]> {
  const overrides = await ruleOverridesRepo.list(db, frameworkId);
  return resolveRuleConfigs(frameworkId, overrides);
}

function mergeEvidence(
  jiraItem: JiraWorkItemData,
  twgBundle: TwgWorkItemBundle | undefined,
  settings: Settings,
): ChainEvidence {
  const confluenceReqs = twgBundle?.confluenceRequirements ?? [];
  const requirements =
    settings.requirementSource.mode === 'confluence_space'
      ? [...confluenceReqs, ...jiraItem.jiraRequirements]
      : [...jiraItem.jiraRequirements, ...confluenceReqs];

  const reqAccess =
    jiraItem.requirementsAccess === 'no_access' || twgBundle?.pagesAccess === 'no_access'
      ? 'no_access'
      : 'ok';

  return {
    workItem: jiraItem.workItem,
    requirements,
    pullRequests: twgBundle?.pullRequests ?? [],
    builds: twgBundle?.builds ?? [],
    deployments: twgBundle?.deployments ?? [],
    approvals: jiraItem.approvals,
    testEvidence: [...(twgBundle?.confluenceTestPages ?? []), ...jiraItem.testEvidence],
    access: {
      devTools: twgBundle?.devToolsAccess ?? 'ok',
      requirements: reqAccess,
      approvals: jiraItem.approvalsAccess,
    },
  };
}

function toChainDTO(record: ChainRecord, gaps: GapRecord[]): TraceChainDTO {
  return {
    id: record.id,
    releaseId: record.releaseId,
    workItemKey: record.workItemKey,
    summary: record.summary,
    completeness: record.completeness,
    hasBlockingGap: record.hasBlockingGap,
    builtAt: record.builtAt,
    links: record.links,
    gaps: gaps.map(toGapDTO),
  };
}

export interface ChainBuilderDeps {
  db: Db;
  twg: TwgClient;
  atlassian: AtlassianClient;
  now?: () => string;
  cacheTtlMs?: number;
}

export interface BuildBatchInput {
  scope: ReleaseScopeInput;
  cursor?: string | null;
  forceRebuild?: boolean;
  actorAccountId: string;
}

export interface BuildBatchResult {
  releaseId: string;
  processedChains: TraceChainDTO[];
  nextCursor: string | null;
  processedCount: number;
  totalCount: number;
  coverage: CoverageSummaryDTO;
  newlyCreatedCriticalGaps: GapRecord[];
}

export async function buildChainsBatch(
  deps: ChainBuilderDeps,
  input: BuildBatchInput,
): Promise<BuildBatchResult> {
  const now = (deps.now ?? (() => new Date().toISOString()))();
  const ttlMs = deps.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;
  const scope = validateReleaseScope(input.scope);
  const releaseId = releaseScopeId(scope);
  const { offset, pageToken } = decodeBatchCursorFull(input.cursor);

  await releaseRepo.ensure(deps.db, releaseId, scope, now);
  const settings = await loadEffectiveSettings(deps.db, scope.projectKey);
  const configs = await loadEffectiveRules(deps.db, scope.frameworkId);
  const ruleCtx: RuleContext = {
    prodEnvironmentName: settings.prodEnvironmentName,
    changeWindow: settings.changeWindow,
  };

  // Fetch at most MAX_BATCH_SIZE (10) work items from Jira asUser
  const searchPage = await deps.atlassian.searchScopeWorkItems(
    scope,
    offset,
    MAX_BATCH_SIZE,
    settings,
    pageToken,
  );
  const batchItems = searchPage.items.slice(0, MAX_BATCH_SIZE);

  // Check per-work-item cache unless forceRebuild is true
  const toBuild: JiraWorkItemData[] = [];
  const cachedDtos = new Map<string, TraceChainDTO>();

  if (!input.forceRebuild) {
    const nowMs = Date.parse(now);
    for (const item of batchItems) {
      const cid = chainIdFor(releaseId, item.workItem.key);
      const existing = await chainRepo.get(deps.db, cid);
      if (existing && nowMs - Date.parse(existing.builtAt) <= ttlMs) {
        const gaps = await gapRepo.listByChain(deps.db, cid);
        cachedDtos.set(item.workItem.key, toChainDTO(existing, gaps));
      } else {
        toBuild.push(item);
      }
    }
  } else {
    toBuild.push(...batchItems);
  }

  // Fetch TWG dev-tool & Confluence page links for uncached items via persisted queries
  const twgMap =
    toBuild.length > 0
      ? await fetchTwgEvidenceForWorkItems(
          deps.twg,
          toBuild.map((i) => i.ari),
          {
            confluenceSpaceKey:
              settings.requirementSource.mode === 'confluence_space'
                ? settings.requirementSource.value
                : undefined,
          },
        )
      : new Map<string, TwgWorkItemBundle>();

  const newlyCreatedCriticalGaps: GapRecord[] = [];
  const freshDtos = new Map<string, TraceChainDTO>();

  for (const item of toBuild) {
    const cid = chainIdFor(releaseId, item.workItem.key);
    const evidence = mergeEvidence(item, twgMap.get(item.ari), settings);
    const results = evaluateChain(evidence, configs, ruleCtx);
    const existingGaps = await gapRepo.listByChain(deps.db, cid);
    const rec = reconcileGaps({
      chainId: cid,
      workItemKey: item.workItem.key,
      results,
      existing: existingGaps,
      now,
    });

    if (rec.upserts.length > 0) {
      await gapRepo.upsertMany(deps.db, releaseId, rec.upserts);
      for (const created of rec.created) {
        await gapRepo.appendEvent(deps.db, created.id, 'created', input.actorAccountId, now, {
          ruleId: created.ruleId,
          severity: created.severity,
        });
        if (created.severity === 'critical') newlyCreatedCriticalGaps.push(created);
      }
      for (const resolved of rec.autoResolved) {
        await gapRepo.appendEvent(deps.db, resolved.id, 'auto_resolved', input.actorAccountId, now);
      }
      for (const reopened of rec.reopened) {
        await gapRepo.appendEvent(deps.db, reopened.id, 'reopened', input.actorAccountId, now);
      }
    }

    const allGaps = await gapRepo.listByChain(deps.db, cid);
    const links = buildTraceLinks(cid, evidence, configs, ruleCtx, now);
    const chainRecord: ChainRecord = {
      id: cid,
      releaseId,
      workItemKey: item.workItem.key,
      summary: item.workItem.summary,
      completeness: completeness(results),
      hasBlockingGap: allGaps.some(isBlocking),
      results,
      builtAt: now,
      builtBy: input.actorAccountId,
      links,
    };
    await chainRepo.save(deps.db, chainRecord);
    freshDtos.set(item.workItem.key, toChainDTO(chainRecord, allGaps));
  }

  const processedChains = batchItems.map(
    (item) => freshDtos.get(item.workItem.key) ?? cachedDtos.get(item.workItem.key)!,
  );

  const nextOffset = offset + batchItems.length;
  const hasMore =
    batchItems.length > 0 &&
    (Boolean(searchPage.nextPageToken) || nextOffset < searchPage.totalCount);
  const nextCursor = hasMore ? encodeBatchCursor(nextOffset, searchPage.nextPageToken) : null;

  await releaseRepo.markBuilt(deps.db, releaseId, searchPage.totalCount, now);
  const overview = await loadReleaseOverview(deps.db, scope);

  return {
    releaseId,
    processedChains,
    nextCursor,
    processedCount: Math.min(nextOffset, searchPage.totalCount),
    totalCount: searchPage.totalCount,
    coverage: overview.coverage,
    newlyCreatedCriticalGaps,
  };
}

export async function loadReleaseOverview(
  db: Db,
  rawScope: ReleaseScopeInput,
): Promise<{
  releaseId: string;
  scope: ReleaseScopeInput;
  coverage: CoverageSummaryDTO;
  chains: TraceChainDTO[];
  lastBuiltAt?: string;
}> {
  const scope = validateReleaseScope(rawScope);
  const releaseId = releaseScopeId(scope);
  const rel = await releaseRepo.get(db, releaseId);
  const configs = await loadEffectiveRules(db, scope.frameworkId);
  const chainRecords = await chainRepo.listByRelease(db, releaseId);
  const allGaps = await gapRepo.listByRelease(db, releaseId);

  const gapsByChain = new Map<string, GapRecord[]>();
  for (const g of allGaps) {
    const list = gapsByChain.get(g.chainId) ?? [];
    list.push(g);
    gapsByChain.set(g.chainId, list);
  }

  const chains = chainRecords.map((c) => {
    const cGaps = gapsByChain.get(c.id) ?? [];
    return toChainDTO({ ...c, hasBlockingGap: cGaps.some(isBlocking) }, cGaps);
  });

  const coverage = computeCoverage(
    releaseId,
    chainRecords.map((c) => ({
      chainId: c.id,
      results: c.results,
      gaps: gapsByChain.get(c.id) ?? [],
    })),
    configs,
  );

  return {
    releaseId,
    scope,
    coverage,
    chains,
    lastBuiltAt: rel?.lastBuiltAt,
  };
}

export async function buildSingleWorkItemChain(
  deps: ChainBuilderDeps,
  input: {
    workItemKey: string;
    frameworkId?: FrameworkId;
    refresh?: boolean;
    persist: boolean;
    actorAccountId: string;
  },
): Promise<TraceChainDTO> {
  const now = (deps.now ?? (() => new Date().toISOString()))();
  const key = input.workItemKey.trim().toUpperCase();
  const projectKey = key.split('-')[0] ?? 'GLOBAL';
  const settings = await loadEffectiveSettings(deps.db, projectKey);
  const frameworkId = input.frameworkId ?? settings.defaultFrameworkId;

  if (!input.refresh && input.persist) {
    const cached = await chainRepo.latestForWorkItem(deps.db, key);
    if (cached) {
      const gaps = await gapRepo.listByChain(deps.db, cached.id);
      return toChainDTO(cached, gaps);
    }
  }

  const configs = await loadEffectiveRules(deps.db, frameworkId);
  const ruleCtx: RuleContext = {
    prodEnvironmentName: settings.prodEnvironmentName,
    changeWindow: settings.changeWindow,
  };

  const jiraItem = await deps.atlassian.getWorkItem(key, settings);
  const twgMap = await fetchTwgEvidenceForWorkItems(deps.twg, [jiraItem.ari], {
    confluenceSpaceKey:
      settings.requirementSource.mode === 'confluence_space'
        ? settings.requirementSource.value
        : undefined,
  });
  const evidence = mergeEvidence(jiraItem, twgMap.get(jiraItem.ari), settings);
  const results = evaluateChain(evidence, configs, ruleCtx);

  // If a chain row already exists for this work item in a release, update it in place when persist=true
  const existingChain = input.persist ? await chainRepo.latestForWorkItem(deps.db, key) : undefined;
  const releaseId = existingChain?.releaseId ?? `item_${frameworkId}`;
  const cid = existingChain?.id ?? chainIdFor(releaseId, key);

  const existingGaps = input.persist ? await gapRepo.listByChain(deps.db, cid) : [];
  const rec = reconcileGaps({
    chainId: cid,
    workItemKey: key,
    results,
    existing: existingGaps,
    now,
  });

  let finalGaps: GapRecord[];
  if (input.persist) {
    if (rec.upserts.length > 0) {
      await gapRepo.upsertMany(deps.db, releaseId, rec.upserts);
    }
    finalGaps = await gapRepo.listByChain(deps.db, cid);
  } else {
    finalGaps = rec.created;
  }

  const links = buildTraceLinks(cid, evidence, configs, ruleCtx, now);
  const record: ChainRecord = {
    id: cid,
    releaseId,
    workItemKey: key,
    summary: jiraItem.workItem.summary,
    completeness: completeness(results),
    hasBlockingGap: finalGaps.some(isBlocking),
    results,
    builtAt: now,
    builtBy: input.actorAccountId,
    links,
  };

  if (input.persist && existingChain) {
    await chainRepo.save(deps.db, record);
  }

  return toChainDTO(record, finalGaps);
}
