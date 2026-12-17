import { describe, expect, it } from 'vitest';
import type { AtlassianClient, JiraWorkItemData } from '../chains/atlassian';
import { PERSISTED_QUERY_KEYS, type PersistedQueryKey, type TwgClient, type TwgPageResponse } from '../chains/twg';
import { MemoryDb } from '../db/memoryDb';
import { createResolverMap } from './handlers';

function createEditableLumenWorld(count = 38) {
  const state = {
    pr1Fixed: false,
    pr2Fixed: false,
    req3Linked: false,
  };

  const makeItems = (): JiraWorkItemData[] =>
    Array.from({ length: count }, (_, idx) => {
      const i = idx + 1;
      const key = `PAY-${100 + i}`;
      return {
        ari: `ari:cloud:jira:lumen:issue/${100 + i}`,
        workItem: {
          key,
          summary: `Lumen Pay change ${i}`,
          url: `https://lumenpay.atlassian.net/browse/${key}`,
          issueType: 'Story',
          status: 'Done',
        },
        jiraRequirements: [],
        approvals:
          i === 4
            ? []
            : [
                {
                  ref: `APPR-${i}`,
                  url: `https://lumenpay.atlassian.net/browse/${key}#approval`,
                  source: 'jira_approval',
                  status: 'approved',
                  approverAccountIds: ['cto-1'],
                  approvedAt: '2026-12-10T09:00:00.000Z',
                },
              ],
        testEvidence: [],
        requirementsAccess: 'ok',
        approvalsAccess: 'ok',
      };
    });

  const atlassian: AtlassianClient = {
    async listProjectReleases() {
      return [
        { id: '1', name: '2.3', released: true, releaseDate: '2026-11-15' },
        { id: '2', name: '2.4', released: false, releaseDate: '2026-12-18' },
      ];
    },
    async searchScopeWorkItems(_scope, offset, limit) {
      const items = makeItems();
      return { items: items.slice(offset, offset + limit), totalCount: items.length };
    },
    async getWorkItem(workItemKey) {
      const found = makeItems().find((x) => x.workItem.key === workItemKey);
      if (!found) throw new Error('Not found');
      return found;
    },
    async filterVisibleWorkItems(keys) {
      return new Set(keys);
    },
  };

  const twg: TwgClient = {
    async executePersistedQuery<TNode>(
      key: PersistedQueryKey,
      variables: Record<string, unknown> & { first: number; after?: string },
    ): Promise<TwgPageResponse<TNode>> {
      if (key === PERSISTED_QUERY_KEYS.workItemDevLinks) {
        const aris = variables.workItemAris as string[];
        const nodes = aris.map((ari) => {
          const i = Number(ari.split('/').pop()) - 100;
          const selfOnly = (i === 1 && !state.pr1Fixed) || (i === 2 && !state.pr2Fixed);
          return {
            workItemAri: ari,
            pullRequestAri: `ari:cloud:bitbucket::pr/${i}`,
            pullRequest: {
              id: `PR-${i}`,
              url: `https://bitbucket.org/lumenpay/core/pull-requests/${i}`,
              state: 'MERGED',
              authorAccountId: 'dev-alice',
              approverAccountIds: selfOnly ? ['dev-alice'] : ['dev-alice', 'dev-bob'],
              mergedAt: '2026-12-10T08:00:00.000Z',
            },
          };
        });
        return { nodes: nodes as unknown as TNode[], pageInfo: { hasNextPage: false }, httpStatus: 200 };
      }

      if (key === PERSISTED_QUERY_KEYS.prBuildsAndDeploys) {
        const prAris = variables.pullRequestAris as string[];
        const nodes = prAris.map((prAri) => {
          const i = Number(prAri.split('/').pop());
          return {
            pullRequestAri: prAri,
            build: {
              id: `B-${i}`,
              url: `https://bitbucket.org/lumenpay/core/pipelines/${i}`,
              state: 'SUCCESSFUL',
              completedAt: '2026-12-10T08:30:00.000Z',
            },
            deployment: {
              id: `D-${i}`,
              url: `https://bitbucket.org/lumenpay/core/deployments/${i}`,
              environmentName: 'production',
              environmentType: 'PRODUCTION',
              state: 'SUCCESSFUL',
              deployedAt: '2026-12-10T10:00:00.000Z',
            },
          };
        });
        return { nodes: nodes as unknown as TNode[], pageInfo: { hasNextPage: false }, httpStatus: 200 };
      }

      if (key === PERSISTED_QUERY_KEYS.workItemRequirementPages) {
        const aris = variables.workItemAris as string[];
        const nodes = aris
          .filter((ari) => {
            const i = Number(ari.split('/').pop()) - 100;
            return i !== 3 || state.req3Linked;
          })
          .map((ari) => {
            const i = Number(ari.split('/').pop()) - 100;
            return {
              workItemAri: ari,
              page: {
                id: `REQPAGE-${i}`,
                url: `https://lumenpay.atlassian.net/wiki/spaces/PAYREQ/pages/${i}`,
                title: `Requirement ${i}`,
                spaceKey: 'PAYREQ',
                status: 'current',
                labels: ['approved'],
              },
            };
          });
        return { nodes: nodes as unknown as TNode[], pageInfo: { hasNextPage: false }, httpStatus: 200 };
      }

      throw new Error(`Unexpected key ${key}`);
    },
  };

  const notifications: Array<{ workItemKey: string; ownerAccountId: string; ruleId: string }> = [];
  const notifier = {
    async notifyGapOwnerOnIssue(input: { workItemKey: string; ownerAccountId: string; gap: { ruleId: string } }) {
      notifications.push({
        workItemKey: input.workItemKey,
        ownerAccountId: input.ownerAccountId,
        ruleId: input.gap.ruleId,
      });
      return { commentId: 'c-1' };
    },
  };

  const confluence = {
    async publishPage({ spaceKey }: { spaceKey: string; title: string; storageBody: string }) {
      return {
        pageId: '5001',
        pageUrl: `https://lumenpay.atlassian.net/wiki/spaces/${spaceKey}/pages/5001`,
      };
    },
  };

  return { state, atlassian, twg, notifier, notifications, confluence };
}

describe('M3 End-to-End Backend Flow across all 17 resolvers', () => {
  it('completes onboarding -> 38-item release build (89.5% / 4 gaps) -> gap assignment, fix & risk acceptance -> 100% -> freeze, publish, export & verify', async () => {
    const db = new MemoryDb();
    const world = createEditableLumenWorld(38);
    let tick = 0;
    const resolvers = createResolverMap({
      db,
      twg: world.twg,
      atlassian: world.atlassian,
      confluence: world.confluence,
      notifier: world.notifier,
      now: () => new Date(Date.UTC(2026, 11, 17, 12, 0, tick++)).toISOString(),
    });
    const grace = { accountId: 'acc-grace' };

    // 1. Settings, frameworks, rule config, onboarding preview, project releases
    const initSettings = await resolvers.getSettings({ projectKey: 'PAY' }, grace);
    expect(initSettings).toMatchObject({ ok: true, data: { onboarded: false } });

    const fwList = await resolvers.listFrameworks({}, grace);
    expect(fwList.ok && fwList.data.frameworks).toHaveLength(4);

    const saved = await resolvers.saveSettings(
      {
        projectKey: 'PAY',
        defaultFrameworkId: 'soc2-cc8',
        requirementSource: { mode: 'confluence_space', value: 'PAYREQ' },
        prodEnvironmentName: 'production',
        approvalSource: 'jira_approval',
        changeWindow: { days: [1, 2, 3, 4], startUtc: '08:00', endUtc: '18:00' },
      },
      grace,
    );
    expect(saved.ok).toBe(true);

    const ruleUpd = await resolvers.updateRuleConfig(
      { frameworkId: 'soc2-cc8', rules: [{ ruleId: 'R-WINDOW', enabled: false }] },
      grace,
    );
    expect(ruleUpd.ok).toBe(true);

    const preview = await resolvers.previewTestChain(
      { workItemKey: 'PAY-105', frameworkId: 'soc2-cc8' },
      grace,
    );
    expect(preview.ok && preview.data.chain.completeness).toBe(1);

    const versions = await resolvers.listProjectReleases({ projectKey: 'PAY' }, grace);
    expect(versions.ok && versions.data.versions.map((v) => v.name)).toContain('2.4');

    // 2. Build Release 2.4 in cursor batches
    const scope = { projectKey: 'PAY', fixVersion: '2.4', frameworkId: 'soc2-cc8' as const };
    let cursor: string | undefined;
    let releaseId = '';
    do {
      const batch = await resolvers.buildChainsBatch({ scope, cursor }, grace);
      expect(batch.ok).toBe(true);
      if (!batch.ok) throw new Error('batch failed');
      releaseId = batch.data.releaseId;
      cursor = batch.data.nextCursor ?? undefined;
    } while (cursor);

    // 3. Verify 89.5% coverage and 4 open gaps
    const overview1 = await resolvers.getReleaseOverview(scope, grace);
    expect(overview1.ok && overview1.data.coverage).toMatchObject({
      totalChains: 38,
      passingChains: 34,
      coveragePercent: 89.5,
      acceptedRiskCount: 0,
    });

    const openGapsRes = await resolvers.listGaps({ releaseId, status: 'open' }, grace);
    expect(openGapsRes.ok).toBe(true);
    if (!openGapsRes.ok) throw new Error('listGaps failed');
    expect(openGapsRes.data.gaps).toHaveLength(4);

    // Issue panel single-item resolver
    const itemPanel = await resolvers.getWorkItemChain({ workItemKey: 'PAY-101' }, grace);
    expect(itemPanel.ok && itemPanel.data.chain.hasBlockingGap).toBe(true);

    // 4. Assign PR gaps to engineering manager (triggers notifications), fix PRs + link requirement, rebuild
    const prGaps = openGapsRes.data.gaps.filter((g) => g.ruleId === 'R-REVIEW');
    expect(prGaps).toHaveLength(2);
    for (const g of prGaps) {
      const assigned = await resolvers.assignGap(
        { gapId: g.id, ownerAccountId: 'acc-eng-mgr', notifyOnIssue: true },
        grace,
      );
      expect(assigned.ok && assigned.data.gap.ownerAccountId).toBe('acc-eng-mgr');
    }
    expect(world.notifications).toHaveLength(2);

    // Simulate fixes in Bitbucket & Confluence, then rebuild
    world.state.pr1Fixed = true;
    world.state.pr2Fixed = true;
    world.state.req3Linked = true;

    let rebuildCursor: string | undefined;
    do {
      const rb = await resolvers.buildChainsBatch(
        { scope, cursor: rebuildCursor, forceRebuild: true },
        grace,
      );
      if (!rb.ok) throw new Error('rebuild failed');
      rebuildCursor = rb.data.nextCursor ?? undefined;
    } while (rebuildCursor);

    // 5. Accept the remaining hotfix approval gap with required justification
    const remainingGaps = await resolvers.listGaps({ releaseId, status: 'open' }, grace);
    if (!remainingGaps.ok) throw new Error('listGaps failed');
    expect(remainingGaps.data.gaps).toHaveLength(1);
    const hotfixGap = remainingGaps.data.gaps[0];
    expect(hotfixGap).toMatchObject({ workItemKey: 'PAY-104', ruleId: 'R-APPROVAL' });

    const missingJust = await resolvers.acceptGapRisk({ gapId: hotfixGap.id, justification: 'ok' }, grace);
    expect(missingJust).toMatchObject({ ok: false, error: { code: 'JUSTIFICATION_REQUIRED' } });

    const accepted = await resolvers.acceptGapRisk(
      {
        gapId: hotfixGap.id,
        justification: 'Emergency hotfix during settlement outage, approved by CTO afterwards',
      },
      grace,
    );
    expect(accepted.ok && accepted.data.gap.status).toBe('accepted_risk');

    // Exercise manual reopen & re-accept / resolve path on a non-blocking test
    const reopened = await resolvers.reopenOrResolveGap({ gapId: hotfixGap.id, action: 'reopen' }, grace);
    expect(reopened.ok && reopened.data.gap.status).toBe('open');
    await resolvers.acceptGapRisk(
      {
        gapId: hotfixGap.id,
        justification: 'Emergency hotfix during settlement outage, approved by CTO afterwards',
      },
      grace,
    );

    // 6. Coverage reaches 100% with 1 accepted risk on record
    const overview2 = await resolvers.getReleaseOverview(scope, grace);
    expect(overview2.ok && overview2.data.coverage).toMatchObject({
      totalChains: 38,
      passingChains: 38,
      coveragePercent: 100,
      acceptedRiskCount: 1,
    });

    // 7. Freeze snapshot + publish Confluence evidence page + export CSV/JSON/print + verify hash
    const frozen = await resolvers.freezeSnapshot(
      { releaseId, publishConfluenceSpaceKey: 'PAYREQ' },
      grace,
    );
    expect(frozen.ok).toBe(true);
    if (!frozen.ok) throw new Error('freeze failed');
    expect(frozen.data.snapshot.sha256).toHaveLength(64);
    expect(frozen.data.snapshot.evidencePageUrl).toContain('/spaces/PAYREQ/pages/5001');

    const snaps = await resolvers.listSnapshots({ releaseId }, grace);
    expect(snaps.ok && snaps.data.snapshots).toHaveLength(1);

    const verified = await resolvers.verifySnapshot({ snapshotId: frozen.data.snapshot.id }, grace);
    expect(verified).toMatchObject({
      ok: true,
      data: { match: true, storedSha256: frozen.data.snapshot.sha256 },
    });

    const csv = await resolvers.exportEvidencePack(
      { snapshotId: frozen.data.snapshot.id, format: 'csv' },
      grace,
    );
    expect(csv.ok && csv.data.content).toContain('Emergency hotfix during settlement outage');

    const json = await resolvers.exportEvidencePack(
      { snapshotId: frozen.data.snapshot.id, format: 'json' },
      grace,
    );
    expect(json.ok && json.data.content).toContain(frozen.data.snapshot.sha256);

    const print = await resolvers.exportEvidencePack(
      { snapshotId: frozen.data.snapshot.id, format: 'print_model' },
      grace,
    );
    expect(print.ok && print.data.printModel?.summary.coveragePercent).toBe(100);
  });
});
