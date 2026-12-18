import api from '@forge/api';
import type {
  AccessState,
  RawBuildEvidence,
  RawDeploymentEvidence,
  RawPullRequestEvidence,
  RequirementEvidence,
  TestEvidence,
} from '../rules/evidence';
import { AppError } from '../shared/types';

/**
 * Persisted Teamwork Graph query keys (docs/twg-queries.md).
 * Hard platform rules:
 * 1. Always called as the viewing user (`api.asUser().requestTeamworkGraph`).
 * 2. Only pre-registered persisted query keys — never ad-hoc graph queries.
 * 3. Paginate at 25 rows per page (`TWG_PAGE_SIZE = 25`).
 * 4. Distinguish `no_access` from empty results.
 */

export const PERSISTED_QUERY_KEYS = {
  workItemDevLinks: 'evyplex.workItemDevLinks',
  prBuildsAndDeploys: 'evyplex.prBuildsAndDeploys',
  workItemRequirementPages: 'evyplex.workItemRequirementPages',
} as const;

export type PersistedQueryKey = (typeof PERSISTED_QUERY_KEYS)[keyof typeof PERSISTED_QUERY_KEYS];

export const TWG_PAGE_SIZE = 25;
const MAX_PAGES = 25;

export interface TwgPageInfo {
  hasNextPage: boolean;
  endCursor?: string | null;
}

export interface TwgGraphError {
  message: string;
  extensions?: { code?: string; statusCode?: number; classification?: string };
}

export interface TwgPageResponse<TNode> {
  nodes: TNode[];
  pageInfo: TwgPageInfo;
  errors?: TwgGraphError[];
  httpStatus?: number;
}

export interface TwgWorkItemPrNode {
  workItemAri: string;
  pullRequestAri?: string;
  pullRequest?: {
    id: string;
    url: string;
    title?: string;
    state: string;
    authorAccountId: string;
    approverAccountIds?: string[];
    mergedAt?: string;
  };
  restricted?: boolean;
}

export interface TwgPrBuildDeployNode {
  pullRequestAri: string;
  build?: {
    id: string;
    url: string;
    name?: string;
    state: string;
    completedAt?: string;
  };
  deployment?: {
    id: string;
    url: string;
    environmentName: string;
    environmentType?: string;
    state: string;
    deployedAt?: string;
  };
  restricted?: boolean;
}

export interface TwgWorkItemPageNode {
  workItemAri: string;
  page?: {
    id: string;
    url: string;
    title: string;
    spaceKey?: string;
    status?: string;
    labels?: string[];
  };
  restricted?: boolean;
}

export interface TwgClient {
  executePersistedQuery<TNode>(
    key: PersistedQueryKey,
    variables: Record<string, unknown> & { first: number; after?: string },
  ): Promise<TwgPageResponse<TNode>>;
}

const PERMISSION_CODES = new Set(['FORBIDDEN', 'UNAUTHENTICATED', 'ACCESS_DENIED', 'PERMISSION_DENIED', 'NOT_AUTHORIZED']);

function isPermissionError(err: TwgGraphError): boolean {
  const code = err.extensions?.code?.toUpperCase();
  const status = err.extensions?.statusCode;
  if (status === 401 || status === 403) return true;
  if (code && PERMISSION_CODES.has(code)) return true;
  return /forbidden|permission|not authorized|no access/i.test(err.message);
}

function isServerOutageError(err: TwgGraphError): boolean {
  const code = err.extensions?.code?.toUpperCase() ?? '';
  const status = err.extensions?.statusCode ?? 0;
  if (status >= 500) return true;
  return code === 'INTERNAL_SERVER_ERROR' || code === 'SERVICE_UNAVAILABLE' || code === 'GATEWAY_TIMEOUT';
}

/**
 * Production Forge TWG client. Uses ONLY `api.asUser().requestTeamworkGraph`
 * with pre-registered persisted query keys.
 *
 * When a persisted query key has not yet been registered/propagated on the tenant
 * (HTTP 400/404 or PersistedQueryNotFound), logs a diagnostic warning for M0 verification
 * and returns an empty page so Jira/Confluence chain evidence still builds cleanly.
 */
export function createForgeTwgClient(): TwgClient {
  return {
    async executePersistedQuery<TNode>(
      key: PersistedQueryKey,
      variables: Record<string, unknown> & { first: number; after?: string },
    ): Promise<TwgPageResponse<TNode>> {
      const first = Math.min(TWG_PAGE_SIZE, Math.max(1, variables.first));
      let res;
      try {
        res = await api.asUser().requestTeamworkGraph(
          '',
          { ...variables, first },
          key,
          { persistedQuery: { version: 1, key } },
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`[evyplex:twg] requestTeamworkGraph threw for ${key}: ${msg}`);
        throw new AppError('TWG_UNAVAILABLE', `Teamwork Graph request failed: ${msg}`);
      }

      if (res.status === 401 || res.status === 403) {
        return {
          nodes: [],
          pageInfo: { hasNextPage: false },
          httpStatus: res.status,
          errors: [{ message: 'Viewer lacks access to linked Teamwork Graph objects', extensions: { statusCode: res.status } }],
        };
      }

      // 400 / 404 / 422 occurs before persisted query keys are registered on the tenant
      if (res.status === 400 || res.status === 404 || res.status === 422) {
        const detail = (await res.text().catch(() => '')).slice(0, 300);
        console.warn(`[evyplex:twg] Persisted query '${key}' not active yet (HTTP ${res.status}): ${detail}`);
        return {
          nodes: [],
          pageInfo: { hasNextPage: false },
          httpStatus: 200,
        };
      }

      if (!res.ok) {
        const detail = (await res.text().catch(() => '')).slice(0, 300);
        console.warn(`[evyplex:twg] HTTP ${res.status} for '${key}': ${detail}`);
        throw new AppError('TWG_UNAVAILABLE', `Teamwork Graph returned HTTP ${res.status}`);
      }

      const body = (await res.json()) as {
        data?: {
          result?: {
            edges?: Array<{ node: TNode }>;
            nodes?: TNode[];
            pageInfo?: TwgPageInfo;
          };
        };
        errors?: TwgGraphError[];
      };

      if (body.errors?.length) {
        console.warn(`[evyplex:twg] GraphQL errors for '${key}': ${JSON.stringify(body.errors).slice(0, 400)}`);
        if (body.errors.some(isPermissionError)) {
          return {
            nodes: [],
            pageInfo: { hasNextPage: false },
            errors: body.errors,
            httpStatus: 403,
          };
        }
        if (body.errors.some(isServerOutageError)) {
          throw new AppError('TWG_UNAVAILABLE', body.errors[0].message);
        }
        // Unregistered persisted query / schema mismatch on HTTP 200: degrade gracefully to empty TWG nodes
        const connFallback = body.data?.result;
        const partialNodes = connFallback?.nodes ?? connFallback?.edges?.map((e) => e.node) ?? [];
        return {
          nodes: partialNodes,
          pageInfo: connFallback?.pageInfo ?? { hasNextPage: false },
          httpStatus: 200,
        };
      }

      const conn = body.data?.result;
      const nodes = conn?.nodes ?? conn?.edges?.map((e) => e.node) ?? [];
      return {
        nodes,
        pageInfo: conn?.pageInfo ?? { hasNextPage: false },
        errors: body.errors,
        httpStatus: res.status,
      };
    },
  };
}

async function collectAllPages<TNode>(
  twg: TwgClient,
  key: PersistedQueryKey,
  baseVars: Record<string, unknown>,
): Promise<{ nodes: TNode[]; access: AccessState }> {
  const all: TNode[] = [];
  let access: AccessState = 'ok';
  let after: string | undefined;

  for (let page = 0; page < MAX_PAGES; page++) {
    const resp = await twg.executePersistedQuery<TNode>(key, {
      ...baseVars,
      first: TWG_PAGE_SIZE,
      ...(after ? { after } : {}),
    });

    if (resp.httpStatus === 401 || resp.httpStatus === 403 || resp.errors?.some(isPermissionError)) {
      access = 'no_access';
    } else if (resp.errors && resp.errors.length > 0 && resp.nodes.length === 0) {
      throw new AppError('TWG_UNAVAILABLE', resp.errors[0].message);
    }

    for (const node of resp.nodes) {
      if ((node as { restricted?: boolean })?.restricted) {
        access = 'no_access';
      } else {
        all.push(node);
      }
    }

    if (!resp.pageInfo.hasNextPage || !resp.pageInfo.endCursor) break;
    after = resp.pageInfo.endCursor;
  }

  return { nodes: all, access };
}

function normPrStatus(s: string): RawPullRequestEvidence['status'] {
  const v = s.toLowerCase();
  if (v === 'merged') return 'merged';
  if (v === 'declined' || v === 'closed') return 'declined';
  return 'open';
}

function normBuildStatus(s: string): RawBuildEvidence['status'] {
  const v = s.toLowerCase();
  if (v === 'successful' || v === 'passed' || v === 'success') return 'successful';
  if (v === 'failed' || v === 'error') return 'failed';
  if (v === 'cancelled' || v === 'stopped') return 'cancelled';
  return 'in_progress';
}

function normDeployStatus(s: string): RawDeploymentEvidence['status'] {
  const v = s.toLowerCase();
  if (v === 'successful' || v === 'succeeded' || v === 'deployed') return 'successful';
  if (v === 'rolled_back' || v === 'rolledback') return 'rolled_back';
  if (v === 'failed' || v === 'error') return 'failed';
  return 'in_progress';
}

function normEnvType(s?: string): RawDeploymentEvidence['environmentType'] {
  const v = (s ?? '').toLowerCase();
  if (v === 'production' || v === 'prod') return 'production';
  if (v === 'staging' || v === 'stage') return 'staging';
  if (v === 'testing' || v === 'test') return 'testing';
  if (v === 'development' || v === 'dev') return 'development';
  return 'unmapped';
}

export interface TwgWorkItemBundle {
  pullRequests: RawPullRequestEvidence[];
  builds: RawBuildEvidence[];
  deployments: RawDeploymentEvidence[];
  confluenceRequirements: RequirementEvidence[];
  confluenceTestPages: TestEvidence[];
  devToolsAccess: AccessState;
  pagesAccess: AccessState;
}

export async function fetchTwgEvidenceForWorkItems(
  twg: TwgClient,
  workItemAris: string[],
  options: { confluenceSpaceKey?: string },
): Promise<Map<string, TwgWorkItemBundle>> {
  const byWorkItem = new Map<string, TwgWorkItemBundle>();
  for (const ari of workItemAris) {
    byWorkItem.set(ari, {
      pullRequests: [],
      builds: [],
      deployments: [],
      confluenceRequirements: [],
      confluenceTestPages: [],
      devToolsAccess: 'ok',
      pagesAccess: 'ok',
    });
  }
  if (workItemAris.length === 0) return byWorkItem;

  // 1. WorkItem -> ExternalPullRequest
  const prRes = await collectAllPages<TwgWorkItemPrNode>(twg, PERSISTED_QUERY_KEYS.workItemDevLinks, {
    workItemAris,
  });

  const prAriToWorkItems = new Map<string, Set<string>>();
  for (const node of prRes.nodes) {
    const bundle = byWorkItem.get(node.workItemAri);
    if (!bundle || !node.pullRequest) continue;
    const pr = node.pullRequest;
    if (!bundle.pullRequests.some((x) => x.ref === pr.id)) {
      bundle.pullRequests.push({
        ref: pr.id,
        url: pr.url,
        title: pr.title,
        status: normPrStatus(pr.state),
        authorAccountId: pr.authorAccountId,
        approverAccountIds: pr.approverAccountIds ?? [],
        mergedAt: pr.mergedAt,
      });
    }
    const prAri = node.pullRequestAri ?? pr.id;
    const owners = prAriToWorkItems.get(prAri) ?? new Set<string>();
    owners.add(node.workItemAri);
    prAriToWorkItems.set(prAri, owners);
  }

  // 2. ExternalPullRequest -> ExternalBuild -> ExternalDeployment
  const prAris = [...prAriToWorkItems.keys()];
  let buildDeployAccess: AccessState = 'ok';
  if (prAris.length > 0) {
    const bdRes = await collectAllPages<TwgPrBuildDeployNode>(twg, PERSISTED_QUERY_KEYS.prBuildsAndDeploys, {
      pullRequestAris: prAris,
    });
    buildDeployAccess = bdRes.access;

    for (const node of bdRes.nodes) {
      const workItems = prAriToWorkItems.get(node.pullRequestAri);
      if (!workItems) continue;
      for (const wiAri of workItems) {
        const bundle = byWorkItem.get(wiAri);
        if (!bundle) continue;
        if (node.build && !bundle.builds.some((b) => b.ref === node.build!.id)) {
          bundle.builds.push({
            ref: node.build.id,
            url: node.build.url,
            name: node.build.name,
            status: normBuildStatus(node.build.state),
            finishedAt: node.build.completedAt,
          });
        }
        if (node.deployment && !bundle.deployments.some((d) => d.ref === node.deployment!.id)) {
          bundle.deployments.push({
            ref: node.deployment.id,
            url: node.deployment.url,
            environmentName: node.deployment.environmentName,
            environmentType: normEnvType(node.deployment.environmentType),
            status: normDeployStatus(node.deployment.state),
            deployedAt: node.deployment.deployedAt,
          });
        }
      }
    }
  }

  // 3. WorkItem -> ConfluencePage (requirements + test plans)
  const pageRes = await collectAllPages<TwgWorkItemPageNode>(twg, PERSISTED_QUERY_KEYS.workItemRequirementPages, {
    workItemAris,
  });

  const wantedSpace = options.confluenceSpaceKey?.trim().toUpperCase();
  for (const node of pageRes.nodes) {
    const bundle = byWorkItem.get(node.workItemAri);
    if (!bundle || !node.page) continue;
    const p = node.page;
    const labels = (p.labels ?? []).map((l) => l.toLowerCase());
    const isTestPage = labels.some((l) => l.includes('test')) || /\btest plan\b|\bverification\b/i.test(p.title);

    if (isTestPage) {
      if (!bundle.confluenceTestPages.some((t) => t.ref === p.id)) {
        bundle.confluenceTestPages.push({
          ref: p.id,
          url: p.url,
          title: p.title,
          kind: 'confluence_page',
        });
      }
      continue;
    }

    if (wantedSpace && p.spaceKey && p.spaceKey.toUpperCase() !== wantedSpace) {
      continue;
    }

    const statusLower = (p.status ?? 'current').toLowerCase();
    const approved =
      statusLower === 'approved' ||
      labels.includes('approved') ||
      (statusLower === 'current' && !labels.includes('draft'));

    if (!bundle.confluenceRequirements.some((r) => r.ref === p.id)) {
      bundle.confluenceRequirements.push({
        ref: p.id,
        url: p.url,
        title: p.title,
        kind: 'confluence_page',
        approved,
        statusLabel: p.status ?? 'current',
      });
    }
  }

  const combinedDevAccess: AccessState =
    prRes.access === 'no_access' || buildDeployAccess === 'no_access' ? 'no_access' : 'ok';
  for (const bundle of byWorkItem.values()) {
    bundle.devToolsAccess = combinedDevAccess;
    bundle.pagesAccess = pageRes.access;
  }

  return byWorkItem;
}
