import { describe, expect, it } from 'vitest';
import { buildChainsBatch } from '../chains/build';
import { MemoryDb } from '../db/memoryDb';
import { freezeSnapshot } from '../snapshot/service';
import {
  AUDIT_ASSISTANT_PROMPT,
  coverageSummaryAction,
  explainChainAction,
  findGapsAction,
} from './actions';

async function setupRovoWorld(visibleKeys = ['PAY-1', 'PAY-2']) {
  const db = new MemoryDb();
  const items = [
    {
      ari: 'ari:cloud:jira:lumen:issue/1',
      workItem: { key: 'PAY-1', summary: 'Card capture', url: 'https://lumen.atlassian.net/browse/PAY-1' },
      jiraRequirements: [{ ref: 'REQ-1', url: 'https://lumen.atlassian.net/browse/REQ-1', title: 'Req 1', kind: 'jira_issue' as const, approved: true }],
      approvals: [{ ref: 'A-1', url: 'https://lumen.atlassian.net/browse/PAY-1#a', source: 'jira_approval' as const, status: 'approved' as const, approverAccountIds: ['cto'], approvedAt: '2026-12-10T09:00:00.000Z' }],
      testEvidence: [],
      requirementsAccess: 'ok' as const,
      approvalsAccess: 'ok' as const,
    },
    {
      ari: 'ari:cloud:jira:lumen:issue/2',
      workItem: { key: 'PAY-2', summary: 'Emergency payout hotfix', url: 'https://lumen.atlassian.net/browse/PAY-2' },
      jiraRequirements: [],
      approvals: [],
      testEvidence: [],
      requirementsAccess: 'ok' as const,
      approvalsAccess: 'ok' as const,
    },
  ];

  const atlassian = {
    listProjectReleases: async () => [],
    searchScopeWorkItems: async () => ({ items, totalCount: items.length }),
    getWorkItem: async (k: string) => items.find((i) => i.workItem.key === k)!,
    filterVisibleWorkItems: async (keys: string[]) => new Set(keys.filter((k) => visibleKeys.includes(k))),
  };
  const twg = {
    executePersistedQuery: async () => ({ nodes: [], pageInfo: { hasNextPage: false }, httpStatus: 200 }),
  };

  const built = await buildChainsBatch(
    { db, atlassian, twg, now: () => '2026-12-17T10:00:00.000Z' },
    { scope: { projectKey: 'PAY', fixVersion: '2.4', frameworkId: 'soc2-cc8' }, actorAccountId: 'grace' },
  );
  await freezeSnapshot(db, {
    releaseId: built.releaseId,
    actorAccountId: 'grace',
    now: () => '2026-12-17T11:00:00.000Z',
  });

  return { db, atlassian, twg };
}

describe('Rovo Audit Assistant actions (Lane D)', () => {
  it('find-gaps filters by rule/severity and hides work items the invoking user cannot view', async () => {
    const full = await setupRovoWorld(['PAY-1', 'PAY-2']);
    const allOpen = await findGapsAction(full, { projectKey: 'PAY', fixVersion: '2.4', ruleId: 'R-REQ' });
    expect(allOpen.gaps.map((g) => g.workItemKey)).toEqual(['PAY-2']);

    const restricted = await setupRovoWorld(['PAY-1']);
    const afterRedaction = await findGapsAction(restricted, { projectKey: 'PAY', fixVersion: '2.4', ruleId: 'R-REQ' });
    expect(afterRedaction.total).toBe(0);
  });

  it('explain-chain summarises links and open gaps and enforces viewer permissions', async () => {
    const world = await setupRovoWorld(['PAY-2']);
    const explained = await explainChainAction(world, { workItemKey: 'PAY-2' });
    expect(explained.workItemKey).toBe('PAY-2');
    expect(explained.openGaps.length).toBeGreaterThan(0);
    expect(explained.plainSummary).toContain('PAY-2');
    expect(explained.plainSummary.toLowerCase()).not.toMatch(/\bcompliant\b|\bcertified\b/);

    await expect(explainChainAction(world, { workItemKey: 'PAY-1' })).rejects.toMatchObject({
      code: 'PERMISSION_DENIED',
    });
  });

  it('coverage-summary returns coverage, latest snapshot, and mandatory disclaimer without prohibited claims', async () => {
    const world = await setupRovoWorld();
    const res = await coverageSummaryAction(world, { projectKey: 'PAY', fixVersion: '2.4' });
    expect(res.coverage.totalChains).toBe(2);
    expect(res.latestSnapshot?.version).toBe(1);
    expect(res.disclaimer).toContain('does not certify');
    expect(AUDIT_ASSISTANT_PROMPT).toContain('Never claim');
  });
});
