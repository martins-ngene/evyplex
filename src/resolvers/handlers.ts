import type { AtlassianClient } from '../chains/atlassian';
import {
  buildChainsBatch,
  buildSingleWorkItemChain,
  loadEffectiveSettings,
  loadReleaseOverview,
} from '../chains/build';
import type { TwgClient } from '../chains/twg';
import type { Db } from '../db/db';
import { chainRepo, gapRepo, releaseRepo, ruleOverridesRepo, settingsRepo } from '../db/repos';
import type { ConfluencePagePublisher } from '../export/confluence';
import { exportEvidencePack, type ExportFormat } from '../export/service';
import type { GapNotifier } from '../notifications/notifier';
import {
  describeFramework,
  FRAMEWORKS,
  isFrameworkId,
  validateOverrides,
} from '../rules/frameworks';
import {
  acceptRisk,
  assignOwner,
  isBlocking,
  reopen,
  resolveManually,
  toGapDTO,
} from '../rules/gaps';
import {
  AppError,
  type ApprovalSource,
  type ChangeWindow,
  type FrameworkId,
  type GapStatus,
  type ReleaseScopeInput,
  type Result,
  type RuleId,
  type Settings,
  type Severity,
} from '../shared/types';
import { freezeSnapshot, listSnapshots, verifySnapshot } from '../snapshot/service';

export interface BackendDeps {
  db: Db;
  twg: TwgClient;
  atlassian: AtlassianClient;
  confluence: ConfluencePagePublisher;
  notifier: GapNotifier;
  now?: () => string;
}

export interface InvocationMeta {
  accountId: string;
}

const APPROVAL_SOURCES: ApprovalSource[] = ['jira_approval', 'jsm_change', 'deploy_gate'];
const HHMM_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function validateChangeWindow(raw: unknown): ChangeWindow | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw !== 'object') {
    throw new AppError('VALIDATION_ERROR', 'changeWindow must be an object', 'changeWindow');
  }
  const w = raw as Record<string, unknown>;
  if (
    !Array.isArray(w.days) ||
    w.days.some((d) => typeof d !== 'number' || !Number.isInteger(d) || d < 0 || d > 6)
  ) {
    throw new AppError('VALIDATION_ERROR', 'changeWindow.days must be integers 0..6', 'changeWindow');
  }
  if (typeof w.startUtc !== 'string' || !HHMM_RE.test(w.startUtc)) {
    throw new AppError('VALIDATION_ERROR', 'changeWindow.startUtc must be HH:mm', 'changeWindow');
  }
  if (typeof w.endUtc !== 'string' || !HHMM_RE.test(w.endUtc)) {
    throw new AppError('VALIDATION_ERROR', 'changeWindow.endUtc must be HH:mm', 'changeWindow');
  }
  return { days: [...new Set(w.days as number[])], startUtc: w.startUtc, endUtc: w.endUtc };
}

export async function wrapEnvelope<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    const data = await fn();
    return { ok: true, data };
  } catch (err) {
    if (err instanceof AppError) {
      return {
        ok: false,
        error: {
          code: err.code,
          message: err.message,
          ...(err.field ? { field: err.field } : {}),
        },
      };
    }
    const message = err instanceof Error ? err.message : 'Unexpected backend error';
    return {
      ok: false,
      error: { code: 'INTERNAL_ERROR', message },
    };
  }
}

export function createResolverMap(deps: BackendDeps) {
  const clock = deps.now ?? (() => new Date().toISOString());

  async function syncChainBlockingFlag(chainId: string): Promise<void> {
    const gaps = await gapRepo.listByChain(deps.db, chainId);
    await chainRepo.setBlocking(deps.db, chainId, gaps.some(isBlocking));
  }

  return {
    getSettings: (payload: { projectKey?: string } = {}, _meta: InvocationMeta) =>
      wrapEnvelope(async () => loadEffectiveSettings(deps.db, payload?.projectKey)),

    saveSettings: (
      payload: {
        projectKey?: string;
        defaultFrameworkId: FrameworkId;
        requirementSource: { mode: 'confluence_space' | 'jira_issue_type'; value: string };
        prodEnvironmentName: string;
        approvalSource: string;
        changeWindow?: unknown;
      },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        if (!meta.accountId) throw new AppError('PERMISSION_DENIED', 'Authentication required');
        if (!isFrameworkId(payload?.defaultFrameworkId)) {
          throw new AppError('VALIDATION_ERROR', 'Invalid defaultFrameworkId', 'defaultFrameworkId');
        }
        const rs = payload?.requirementSource;
        if (
          !rs ||
          (rs.mode !== 'confluence_space' && rs.mode !== 'jira_issue_type') ||
          typeof rs.value !== 'string' ||
          !rs.value.trim()
        ) {
          throw new AppError('VALIDATION_ERROR', 'Valid requirementSource is required', 'requirementSource');
        }
        const prodEnv = typeof payload?.prodEnvironmentName === 'string' ? payload.prodEnvironmentName.trim() : '';
        if (!prodEnv) {
          throw new AppError('VALIDATION_ERROR', 'prodEnvironmentName is required', 'prodEnvironmentName');
        }
        if (!APPROVAL_SOURCES.includes(payload?.approvalSource as ApprovalSource)) {
          throw new AppError('VALIDATION_ERROR', 'Invalid approvalSource', 'approvalSource');
        }
        const changeWindow = validateChangeWindow(payload.changeWindow);
        const settings: Settings = {
          onboarded: true,
          defaultFrameworkId: payload.defaultFrameworkId,
          requirementSource: { mode: rs.mode, value: rs.value.trim() },
          prodEnvironmentName: prodEnv,
          approvalSource: payload.approvalSource as ApprovalSource,
          ...(changeWindow ? { changeWindow } : {}),
        };
        const savedAt = clock();
        const scopeKey = payload.projectKey?.trim()
          ? `project:${payload.projectKey.trim().toUpperCase()}`
          : 'global';
        await settingsRepo.save(deps.db, scopeKey, settings, meta.accountId, savedAt);
        return { savedAt };
      }),

    listFrameworks: (_payload: Record<string, never> = {}, _meta: InvocationMeta) =>
      wrapEnvelope(async () => {
        const frameworks = await Promise.all(
          Object.values(FRAMEWORKS).map(async (fw) => {
            const overrides = await ruleOverridesRepo.list(deps.db, fw.id);
            return describeFramework(fw, overrides);
          }),
        );
        return { frameworks };
      }),

    updateRuleConfig: (
      payload: { frameworkId: FrameworkId; rules: unknown },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        if (!meta.accountId) throw new AppError('PERMISSION_DENIED', 'Authentication required');
        if (!isFrameworkId(payload?.frameworkId)) {
          throw new AppError('VALIDATION_ERROR', 'Invalid frameworkId', 'frameworkId');
        }
        const overrides = validateOverrides(payload?.rules);
        const updatedAt = clock();
        await ruleOverridesRepo.upsertMany(deps.db, payload.frameworkId, overrides, meta.accountId, updatedAt);
        return { updatedAt };
      }),

    previewTestChain: (
      payload: { workItemKey: string; frameworkId: FrameworkId },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        if (!payload?.workItemKey?.trim()) {
          throw new AppError('VALIDATION_ERROR', 'workItemKey is required', 'workItemKey');
        }
        if (!isFrameworkId(payload?.frameworkId)) {
          throw new AppError('VALIDATION_ERROR', 'Invalid frameworkId', 'frameworkId');
        }
        const chain = await buildSingleWorkItemChain(
          { db: deps.db, twg: deps.twg, atlassian: deps.atlassian, now: clock },
          {
            workItemKey: payload.workItemKey,
            frameworkId: payload.frameworkId,
            refresh: true,
            persist: false,
            actorAccountId: meta.accountId,
          },
        );
        return { chain };
      }),

    listProjectReleases: (payload: { projectKey: string }, _meta: InvocationMeta) =>
      wrapEnvelope(async () => {
        if (!payload?.projectKey?.trim()) {
          throw new AppError('VALIDATION_ERROR', 'projectKey is required', 'projectKey');
        }
        const versions = await deps.atlassian.listProjectReleases(payload.projectKey.trim().toUpperCase());
        return { versions };
      }),

    getReleaseOverview: (payload: ReleaseScopeInput, _meta: InvocationMeta) =>
      wrapEnvelope(async () => loadReleaseOverview(deps.db, payload)),

    buildChainsBatch: (
      payload: { scope: ReleaseScopeInput; cursor?: string; forceRebuild?: boolean },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        const res = await buildChainsBatch(
          { db: deps.db, twg: deps.twg, atlassian: deps.atlassian, now: clock },
          {
            scope: payload?.scope,
            cursor: payload?.cursor,
            forceRebuild: payload?.forceRebuild,
            actorAccountId: meta.accountId,
          },
        );
        const { newlyCreatedCriticalGaps, ...publicResult } = res;
        // If any newly created critical gap already has an owner, mention them on the issue (F14)
        for (const g of newlyCreatedCriticalGaps) {
          if (g.ownerAccountId) {
            await deps.notifier.notifyGapOwnerOnIssue({
              workItemKey: g.workItemKey,
              ownerAccountId: g.ownerAccountId,
              gap: g,
            });
          }
        }
        return publicResult;
      }),

    getWorkItemChain: (
      payload: { workItemKey: string; frameworkId?: FrameworkId; refresh?: boolean },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        if (!payload?.workItemKey?.trim()) {
          throw new AppError('VALIDATION_ERROR', 'workItemKey is required', 'workItemKey');
        }
        if (payload.frameworkId !== undefined && !isFrameworkId(payload.frameworkId)) {
          throw new AppError('VALIDATION_ERROR', 'Invalid frameworkId', 'frameworkId');
        }
        const chain = await buildSingleWorkItemChain(
          { db: deps.db, twg: deps.twg, atlassian: deps.atlassian, now: clock },
          {
            workItemKey: payload.workItemKey,
            frameworkId: payload.frameworkId,
            refresh: payload.refresh,
            persist: true,
            actorAccountId: meta.accountId,
          },
        );
        return { chain };
      }),

    listGaps: (
      payload: {
        releaseId: string;
        severity?: Severity;
        status?: GapStatus;
        ruleId?: RuleId;
        ownerAccountId?: string;
      },
      _meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        const rel = payload?.releaseId ? await releaseRepo.get(deps.db, payload.releaseId) : undefined;
        if (!rel) throw new AppError('NOT_FOUND', `Release scope ${String(payload?.releaseId)} not found`);
        const gaps = await gapRepo.listByRelease(deps.db, rel.id, {
          severity: payload.severity,
          status: payload.status,
          ruleId: payload.ruleId,
          ownerAccountId: payload.ownerAccountId,
        });
        return { gaps: gaps.map(toGapDTO) };
      }),

    assignGap: (
      payload: { gapId: string; ownerAccountId: string; notifyOnIssue?: boolean },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        if (!meta.accountId) throw new AppError('PERMISSION_DENIED', 'Authentication required');
        const found = payload?.gapId ? await gapRepo.get(deps.db, payload.gapId) : undefined;
        if (!found) throw new AppError('NOT_FOUND', `Gap ${String(payload?.gapId)} not found`);
        const now = clock();
        const updated = assignOwner(found, payload.ownerAccountId, now);
        await gapRepo.upsertMany(deps.db, found.releaseId, [updated]);
        await gapRepo.appendEvent(deps.db, updated.id, 'assigned', meta.accountId, now, {
          ownerAccountId: updated.ownerAccountId,
        });
        if (payload.notifyOnIssue || updated.severity === 'critical') {
          await deps.notifier.notifyGapOwnerOnIssue({
            workItemKey: updated.workItemKey,
            ownerAccountId: updated.ownerAccountId!,
            gap: updated,
          });
        }
        return { gap: toGapDTO(updated) };
      }),

    acceptGapRisk: (
      payload: { gapId: string; justification: string },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        const found = payload?.gapId ? await gapRepo.get(deps.db, payload.gapId) : undefined;
        if (!found) throw new AppError('NOT_FOUND', `Gap ${String(payload?.gapId)} not found`);
        const now = clock();
        const updated = acceptRisk(found, payload?.justification, meta.accountId, now);
        await gapRepo.upsertMany(deps.db, found.releaseId, [updated]);
        await gapRepo.appendEvent(deps.db, updated.id, 'accepted_risk', meta.accountId, now, {
          justification: updated.justification,
        });
        await syncChainBlockingFlag(updated.chainId);
        return { gap: toGapDTO(updated) };
      }),

    reopenOrResolveGap: (
      payload: { gapId: string; action: 'resolve' | 'reopen'; note?: string },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        if (!meta.accountId) throw new AppError('PERMISSION_DENIED', 'Authentication required');
        const found = payload?.gapId ? await gapRepo.get(deps.db, payload.gapId) : undefined;
        if (!found) throw new AppError('NOT_FOUND', `Gap ${String(payload?.gapId)} not found`);
        const now = clock();
        let updated;
        if (payload.action === 'resolve') {
          updated = resolveManually(found, meta.accountId, now, payload.note);
        } else if (payload.action === 'reopen') {
          updated = reopen(found, now);
        } else {
          throw new AppError('VALIDATION_ERROR', 'action must be "resolve" or "reopen"', 'action');
        }
        await gapRepo.upsertMany(deps.db, found.releaseId, [updated]);
        await gapRepo.appendEvent(deps.db, updated.id, payload.action, meta.accountId, now, {
          note: payload.note,
        });
        await syncChainBlockingFlag(updated.chainId);
        return { gap: toGapDTO(updated) };
      }),

    listSnapshots: (payload: { releaseId: string }, _meta: InvocationMeta) =>
      wrapEnvelope(async () => ({
        snapshots: await listSnapshots(deps.db, payload?.releaseId),
      })),

    freezeSnapshot: (
      payload: { releaseId: string; publishConfluenceSpaceKey?: string },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () => {
        const frozen = await freezeSnapshot(deps.db, {
          releaseId: payload?.releaseId,
          actorAccountId: meta.accountId,
          now: clock,
        });
        let evidencePageUrl = frozen.snapshot.evidencePageUrl;
        if (payload?.publishConfluenceSpaceKey?.trim()) {
          const pub = await exportEvidencePack(
            {
              db: deps.db,
              atlassian: deps.atlassian,
              confluence: deps.confluence,
              now: clock,
            },
            {
              snapshotId: frozen.snapshot.id,
              format: 'confluence_page',
              confluenceSpaceKey: payload.publishConfluenceSpaceKey,
              actorAccountId: meta.accountId,
            },
          );
          evidencePageUrl = pub.pageUrl;
        }
        return {
          snapshot: {
            ...frozen.snapshot,
            ...(evidencePageUrl ? { evidencePageUrl } : {}),
          },
        };
      }),

    verifySnapshot: (payload: { snapshotId: string }, _meta: InvocationMeta) =>
      wrapEnvelope(async () => verifySnapshot(deps.db, payload?.snapshotId, clock)),

    exportEvidencePack: (
      payload: { snapshotId: string; format: ExportFormat; confluenceSpaceKey?: string },
      meta: InvocationMeta,
    ) =>
      wrapEnvelope(async () =>
        exportEvidencePack(
          {
            db: deps.db,
            atlassian: deps.atlassian,
            confluence: deps.confluence,
            now: clock,
          },
          {
            snapshotId: payload?.snapshotId,
            format: payload?.format,
            confluenceSpaceKey: payload?.confluenceSpaceKey,
            actorAccountId: meta.accountId,
          },
        ),
      ),
  };
}
