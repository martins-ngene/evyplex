import Resolver from '@forge/resolver';
import { createForgeAtlassianClient } from './chains/atlassian';
import { createForgeTwgClient } from './chains/twg';
import { forgeDb } from './db/db';
import { ensureSchema } from './db/migrations';
import { createForgeConfluencePublisher } from './export/confluence';
import { createForgeGapNotifier } from './notifications/notifier';
import { createResolverMap, type BackendDeps } from './resolvers/handlers';
import {
  coverageSummaryAction,
  explainChainAction,
  findGapsAction,
  type CoverageSummaryInput,
  type ExplainChainInput,
  type FindGapsInput,
} from './rovo/actions';

function createProductionDeps(cloudId?: string): BackendDeps {
  return {
    db: forgeDb,
    twg: createForgeTwgClient(),
    atlassian: createForgeAtlassianClient(cloudId),
    confluence: createForgeConfluencePublisher(),
    notifier: createForgeGapNotifier(),
  };
}

const resolver = new Resolver();

for (const key of [
  'getSettings',
  'saveSettings',
  'listFrameworks',
  'updateRuleConfig',
  'previewTestChain',
  'listProjectReleases',
  'getReleaseOverview',
  'buildChainsBatch',
  'getWorkItemChain',
  'listGaps',
  'assignGap',
  'acceptGapRisk',
  'reopenOrResolveGap',
  'listSnapshots',
  'freezeSnapshot',
  'verifySnapshot',
  'exportEvidencePack',
] as const) {
  resolver.define(key, async (req) => {
    await ensureSchema();
    const ctx = (req.context ?? {}) as { accountId?: string; cloudId?: string };
    const map = createResolverMap(createProductionDeps(ctx.cloudId));
    const fn = map[key] as (payload: unknown, meta: { accountId: string }) => Promise<unknown>;
    return fn(req.payload ?? {}, { accountId: ctx.accountId ?? '' });
  });
}

/** Custom UI resolver entrypoint (`function` module in manifest.yml). */
export const resolverHandler = resolver.getDefinitions();

/** App lifecycle handler (`avi:forge:installed:app` / `avi:forge:upgraded:app`) to apply SQL migrations. */
export async function lifecycleHandler(): Promise<void> {
  await ensureSchema();
}

/** Rovo action: `find-gaps`. */
export async function findGapsRovoHandler(
  payload: FindGapsInput,
  context?: { cloudId?: string },
) {
  await ensureSchema();
  const deps = createProductionDeps(context?.cloudId);
  return findGapsAction(deps, payload);
}

/** Rovo action: `explain-chain`. */
export async function explainChainRovoHandler(
  payload: ExplainChainInput,
  context?: { accountId?: string; cloudId?: string },
) {
  await ensureSchema();
  const deps = createProductionDeps(context?.cloudId);
  return explainChainAction(deps, payload, context?.accountId ?? 'rovo-user');
}

/** Rovo action: `coverage-summary`. */
export async function coverageSummaryRovoHandler(
  payload: CoverageSummaryInput,
  context?: { cloudId?: string },
) {
  await ensureSchema();
  const deps = createProductionDeps(context?.cloudId);
  return coverageSummaryAction(deps, payload);
}
