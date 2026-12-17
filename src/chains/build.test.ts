import { describe, expect, it } from 'vitest';
import { MemoryDb } from '../db/memoryDb';
import type { ReleaseScopeInput, Settings } from '../shared/types';
import type { AtlassianClient, JiraWorkItemData } from './atlassian';
import { buildChainsBatch, buildSingleWorkItemChain, loadReleaseOverview, MAX_BATCH_SIZE } from './build';
import { PERSISTED_QUERY_KEYS, TWG_PAGE_SIZE, type PersistedQueryKey, type TwgClient, type TwgPageResponse } from './twg';

function makeLumenPayFixtures(count = 38, opts: { fixMissingReqOnItem3?: boolean; forbidTwg?: boolean } = {}) {
  const items: JiraWorkItemData[] = [];
  for (let i = 1; i <= count; i++) {
    const key = `PAY-${100 + i}`;
    const ari = `ari:cloud:jira:lumen:issue/${100 + i}`;
    // Item 4 lacks approval
    const hasApproval = i !== 4;
    items.push({
      ari,
      workItem: {
        key,
        summary: `Payment feature ${i}`,
        url: `https://lumenpay.atlassian.net/browse/${key}`,
        issueType: 'Story',
        status: 'Done',
      },
      jiraRequirements: [],
      approvals: hasApproval
        ? [
            {
              ref: `appr-${i}`,
              url: `https://lumenpay.atlassian.net/browse/${key}#approval`,
              source: 'jira_approval',
              status: 'approved',
              approverAccountIds: ['cto-1'],
              approvedAt: '2026-12-10T09:00:00.000Z',
            },
          ]
        : [],
      testEvidence: [],
      requirementsAccess: 'ok',
      approvalsAccess: 'ok',
    });
  }

  const atlassianCalls: Array<{ offset: number; limit: number }> = [];
  const atlassian: AtlassianClient = {
    async listProjectReleases() {
      return [{ id: '10', name: '2.4', released: false }];
    },
    async searchScopeWorkItems(_scope: ReleaseScopeInput, offset: number, limit: number, _settings: Settings) {
      atlassianCalls.push({ offset, limit });
      return {
        items: items.slice(offset, offset + limit),
        totalCount: items.length,
      };
    },
    async getWorkItem(workItemKey: string) {
      const found = items.find((x) => x.workItem.key === workItemKey);
      if (!found) throw new Error('Not found');
      return found;
    },
    async filterVisibleWorkItems(keys: string[]) {
      return new Set(keys);
    },
  };

  const twgCalls: Array<{ key: PersistedQueryKey; first: number; after?: string }> = [];
  const twg: TwgClient = {
    async executePersistedQuery<TNode>(
      key: PersistedQueryKey,
      variables: Record<string, unknown> & { first: number; after?: string },
    ): Promise<TwgPageResponse<TNode>> {
      twgCalls.push({ key, first: variables.first, after: variables.after });

      if (opts.forbidTwg && key !== PERSISTED_QUERY_KEYS.workItemRequirementPages) {
        return {
          nodes: [],
          pageInfo: { hasNextPage: false },
          httpStatus: 403,
          errors: [{ message: 'Forbidden', extensions: { code: 'FORBIDDEN', statusCode: 403 } }],
        };
      }

      if (key === PERSISTED_QUERY_KEYS.workItemDevLinks) {
        const aris = variables.workItemAris as string[];
        const nodes = aris.map((ari) => {
          const idx = Number(ari.split('/').pop()) - 100;
          // Items 1 and 2 have self-approved PRs!
          const selfApproved = idx === 1 || idx === 2;
          return {
            workItemAri: ari,
            pullRequestAri: `ari:cloud:bitbucket::pr/${idx}`,
            pullRequest: {
              id: `PR-${idx}`,
              url: `https://bitbucket.org/lumenpay/core/pull-requests/${idx}`,
              title: `Implement PAY-${100 + idx}`,
              state: 'MERGED',
              authorAccountId: 'dev-alice',
              approverAccountIds: selfApproved ? ['dev-alice'] : ['dev-bob'],
              mergedAt: '2026-12-10T08:00:00.000Z',
            },
          };
        });
        return { nodes: nodes as unknown as TNode[], pageInfo: { hasNextPage: false }, httpStatus: 200 };
      }

      if (key === PERSISTED_QUERY_KEYS.prBuildsAndDeploys) {
        const prAris = variables.pullRequestAris as string[];
        // Simulate multi-page pagination (2 rows per page when >5 items, to exercise pageInfo loop)
        const allNodes = prAris.flatMap((prAri) => {
          const idx = Number(prAri.split('/').pop());
          return [
            {
              pullRequestAri: prAri,
              build: {
                id: `BUILD-${idx}`,
                url: `https://bitbucket.org/lumenpay/core/pipelines/results/${idx}`,
                state: 'SUCCESSFUL',
                completedAt: '2026-12-10T08:30:00.000Z',
              },
              deployment: {
                id: `DEPLOY-${idx}`,
                url: `https://bitbucket.org/lumenpay/core/deployments/${idx}`,
                environmentName: 'production',
                environmentType: 'PRODUCTION',
                state: 'SUCCESSFUL',
                deployedAt: '2026-12-10T10:00:00.000Z',
              },
            },
            // Extra staging row so total rows can exceed 15
            {
              pullRequestAri: prAri,
              deployment: {
                id: `DEPLOY-TEST-${idx}`,
                url: `https://bitbucket.org/lumenpay/core/deployments/test-${idx}`,
                environmentName: 'test',
                environmentType: 'TESTING',
                state: 'SUCCESSFUL',
                deployedAt: '2026-12-10T08:40:00.000Z',
              },
            },
          ];
        });
        const start = variables.after ? Number(variables.after) : 0;
        const pageSize = Math.min(variables.first, 12);
        const slice = allNodes.slice(start, start + pageSize);
        const next = start + slice.length;
        return {
          nodes: slice as unknown as TNode[],
          pageInfo: {
            hasNextPage: next < allNodes.length,
            endCursor: next < allNodes.length ? String(next) : null,
          },
          httpStatus: 200,
        };
      }

      if (key === PERSISTED_QUERY_KEYS.workItemRequirementPages) {
        const aris = variables.workItemAris as string[];
        // Item 3 lacks a requirement unless fixed
        const nodes = aris
          .filter((ari) => {
            const idx = Number(ari.split('/').pop()) - 100;
            return idx !== 3 || Boolean(opts.fixMissingReqOnItem3);
          })
          .map((ari) => {
            const idx = Number(ari.split('/').pop()) - 100;
            return {
              workItemAri: ari,
              page: {
                id: `PAGE-${idx}`,
                url: `https://lumenpay.atlassian.net/wiki/spaces/PAYREQ/pages/${idx}`,
                title: `REQ-${idx}: Payment Spec`,
                spaceKey: 'PAYREQ',
                status: 'current',
                labels: ['approved'],
              },
            };
          });
        return { nodes: nodes as unknown as TNode[], pageInfo: { hasNextPage: false }, httpStatus: 200 };
      }

      throw new Error(`Unexpected query key ${key}`);
    },
  };

  return { atlassian, twg, atlassianCalls, twgCalls };
}

describe('buildChainsBatch (Lane A)', () => {
  const scope: ReleaseScopeInput = {
    projectKey: 'PAY',
    fixVersion: '2.4',
    frameworkId: 'soc2-cc8',
  };

  it('builds a 38-item release in 10-item batches using persisted TWG query keys only, matching the 89.5% demo arc', async () => {
    const db = new MemoryDb();
    const { atlassian, twg, atlassianCalls, twgCalls } = makeLumenPayFixtures(38);
    let cursor: string | null = null;
    const batchLengths: number[] = [];
    let lastResult;

    do {
      lastResult = await buildChainsBatch(
        { db, twg, atlassian, now: () => '2026-12-17T12:00:00.000Z' },
        { scope, cursor, actorAccountId: 'grace' },
      );
      batchLengths.push(lastResult.processedChains.length);
      expect(lastResult.processedChains.length).toBeLessThanOrEqual(MAX_BATCH_SIZE);
      cursor = lastResult.nextCursor;
    } while (cursor);

    expect(batchLengths).toEqual([10, 10, 10, 8]);
    expect(atlassianCalls).toHaveLength(4);
    expect(lastResult!.totalCount).toBe(38);
    expect(lastResult!.processedCount).toBe(38);
    expect(lastResult!.coverage).toMatchObject({
      totalChains: 38,
      passingChains: 34,
      coveragePercent: 89.5,
      gapsBySeverity: { critical: 3, high: 1, medium: 0, low: 0 },
    });

    // Only registered persisted query keys were called, always with first <= 25
    const validKeys = new Set(Object.values(PERSISTED_QUERY_KEYS));
    for (const call of twgCalls) {
      expect(validKeys.has(call.key)).toBe(true);
      expect(call.first).toBeLessThanOrEqual(TWG_PAGE_SIZE);
    }
    // Pagination exercised on prBuildsAndDeploys (20 rows > 12 simulated page size)
    expect(twgCalls.some((c) => c.after !== undefined)).toBe(true);
  });

  it('reuses cached chains within TTL and auto-resolves gaps on forceRebuild when fixed', async () => {
    const db = new MemoryDb();
    const fix1 = makeLumenPayFixtures(4, { fixMissingReqOnItem3: false });

    const first = await buildChainsBatch(
      { db, twg: fix1.twg, atlassian: fix1.atlassian, now: () => '2026-12-17T12:00:00.000Z' },
      { scope, actorAccountId: 'grace' },
    );
    expect(first.coverage.passingChains).toBe(0); // items 1&2 self-approved, 3 no req, 4 no approval
    const initialTwgCallCount = fix1.twgCalls.length;

    // Second call 1 minute later without forceRebuild -> 0 TWG calls (served from cache)
    await buildChainsBatch(
      { db, twg: fix1.twg, atlassian: fix1.atlassian, now: () => '2026-12-17T12:01:00.000Z' },
      { scope, actorAccountId: 'grace' },
    );
    expect(fix1.twgCalls.length).toBe(initialTwgCallCount);

    // Fix requirement on PAY-103 and forceRebuild -> PAY-103 gap auto-resolves
    const fix2 = makeLumenPayFixtures(4, { fixMissingReqOnItem3: true });
    await buildChainsBatch(
      { db, twg: fix2.twg, atlassian: fix2.atlassian, now: () => '2026-12-17T12:02:00.000Z' },
      { scope, forceRebuild: true, actorAccountId: 'grace' },
    );
    const overview = await loadReleaseOverview(db, scope);
    expect(overview.coverage.passingChains).toBe(1);
    const pay103 = overview.chains.find((c) => c.workItemKey === 'PAY-103')!;
    expect(pay103.hasBlockingGap).toBe(false);
    expect(pay103.gaps.find((g) => g.ruleId === 'R-REQ')?.status).toBe('resolved');
  });

  it('marks inaccessible repository links as no_access rather than missing (QA 14.3)', async () => {
    const db = new MemoryDb();
    const { atlassian, twg } = makeLumenPayFixtures(1, { forbidTwg: true });

    const chain = await buildSingleWorkItemChain(
      { db, twg, atlassian, now: () => '2026-12-17T12:00:00.000Z' },
      { workItemKey: 'PAY-101', frameworkId: 'soc2-cc8', persist: false, actorAccountId: 'auditor-no-repo' },
    );

    for (const devType of ['pull_request', 'review', 'build', 'deployment'] as const) {
      const link = chain.links.find((l) => l.type === devType);
      expect(link?.status).toBe('no_access');
    }
    for (const gap of chain.gaps) {
      expect(gap.reason.toLowerCase()).not.toContain('missing');
    }
  });

  it('supports audit period scopes (periodStart + periodEnd)', async () => {
    const db = new MemoryDb();
    const { atlassian, twg } = makeLumenPayFixtures(5);
    const res = await buildChainsBatch(
      { db, twg, atlassian, now: () => '2026-12-17T12:00:00.000Z' },
      {
        scope: {
          projectKey: 'PAY',
          periodStart: '2026-10-01',
          periodEnd: '2026-12-31',
          frameworkId: 'iso27001-a8',
        },
        actorAccountId: 'grace',
      },
    );
    expect(res.totalCount).toBe(5);
    expect(res.nextCursor).toBeNull();
  });
});
