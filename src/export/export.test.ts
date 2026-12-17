import { describe, expect, it } from 'vitest';
import { buildChainsBatch } from '../chains/build';
import { MemoryDb } from '../db/memoryDb';
import { freezeSnapshot, listSnapshots } from '../snapshot/service';
import { csvCell } from './exporters';
import { exportEvidencePack } from './service';

async function setupFrozenSnapshot(visibleSubset?: string[]) {
  const db = new MemoryDb();
  const items = [
    {
      ari: 'ari:cloud:jira:lumen:issue/1',
      workItem: { key: 'PAY-1', summary: 'Normal change', url: 'https://x/browse/PAY-1' },
      jiraRequirements: [{ ref: 'REQ-1', url: 'https://x/REQ-1', title: 'Req 1', kind: 'jira_issue' as const, approved: true }],
      approvals: [{ ref: 'A-1', url: 'https://x/PAY-1#a', source: 'jira_approval' as const, status: 'approved' as const, approverAccountIds: ['cto'], approvedAt: '2026-12-10T09:00:00.000Z' }],
      testEvidence: [],
      requirementsAccess: 'ok' as const,
      approvalsAccess: 'ok' as const,
    },
    {
      ari: 'ari:cloud:jira:lumen:issue/2',
      workItem: { key: 'PAY-2', summary: '=CMD("restricted item")', url: 'https://x/browse/PAY-2' },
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
    getWorkItem: async () => items[0],
    filterVisibleWorkItems: async (keys: string[]) => new Set(visibleSubset ?? keys),
  };

  const built = await buildChainsBatch(
    {
      db,
      atlassian,
      twg: { executePersistedQuery: async () => ({ nodes: [], pageInfo: { hasNextPage: false }, httpStatus: 200 }) },
      now: () => '2026-12-17T10:00:00.000Z',
    },
    { scope: { projectKey: 'PAY', fixVersion: '2.4', frameworkId: 'soc2-cc8' }, actorAccountId: 'grace' },
  );

  const frozen = await freezeSnapshot(db, {
    releaseId: built.releaseId,
    actorAccountId: 'grace',
    now: () => '2026-12-17T11:00:00.000Z',
  });

  const publishedPages: Array<{ spaceKey: string; title: string; storageBody: string }> = [];
  const confluence = {
    async publishPage(p: { spaceKey: string; title: string; storageBody: string }) {
      publishedPages.push(p);
      return { pageId: '777', pageUrl: `https://lumenpay.atlassian.net/wiki/spaces/${p.spaceKey}/pages/777` };
    },
  };

  return { db, atlassian, confluence, publishedPages, snapshot: frozen.snapshot, releaseId: built.releaseId };
}

describe('evidence pack exports (Lane C)', () => {
  it('neutralizes spreadsheet formula injection in CSV cells and includes UTF-8 BOM + disclaimer', async () => {
    expect(csvCell('=1+1')).toBe("'=1+1");
    expect(csvCell('+cmd')).toBe("'+cmd");
    expect(csvCell('hello, "world"')).toBe('"hello, ""world"""');

    const { db, atlassian, confluence, snapshot } = await setupFrozenSnapshot();
    const res = await exportEvidencePack(
      { db, atlassian, confluence },
      { snapshotId: snapshot.id, format: 'csv', actorAccountId: 'grace' },
    );
    expect(res.content?.startsWith('\uFEFF')).toBe(true);
    expect(res.content).toContain("'=CMD(\"\"restricted item\"\")");
    expect(res.content).toContain(snapshot.sha256);
    expect(res.content).toContain('does not certify');
    expect(res.content?.toLowerCase()).not.toMatch(/\bcompliant\b|\bcertified\b/);
  });

  it('redacts work items the viewing user cannot access across CSV, JSON, print_model, and Confluence', async () => {
    const { db, atlassian, confluence, snapshot, publishedPages, releaseId } = await setupFrozenSnapshot(['PAY-1']);

    const jsonExp = await exportEvidencePack(
      { db, atlassian, confluence },
      { snapshotId: snapshot.id, format: 'json', actorAccountId: 'limited-user' },
    );
    expect(jsonExp.content).toContain('PAY-1');
    expect(jsonExp.content).not.toContain('PAY-2');
    const parsed = JSON.parse(jsonExp.content!);
    expect(parsed.redactedChainCount).toBe(1);

    const printExp = await exportEvidencePack(
      { db, atlassian, confluence },
      { snapshotId: snapshot.id, format: 'print_model', actorAccountId: 'limited-user' },
    );
    expect(printExp.printModel?.chains.map((c) => c.workItemKey)).toEqual(['PAY-1']);
    expect(printExp.printModel?.summary.redactedChainCount).toBe(1);

    const confExp = await exportEvidencePack(
      { db, atlassian, confluence },
      { snapshotId: snapshot.id, format: 'confluence_page', confluenceSpaceKey: 'PAYREQ', actorAccountId: 'limited-user' },
    );
    expect(confExp.pageUrl).toBe('https://lumenpay.atlassian.net/wiki/spaces/PAYREQ/pages/777');
    expect(publishedPages[0].storageBody).toContain('PAY-1');
    expect(publishedPages[0].storageBody).not.toContain('PAY-2');
    expect(publishedPages[0].storageBody).toContain(snapshot.sha256);

    // Publication URL attaches to listSnapshots without updating the snapshots table
    const snaps = await listSnapshots(db, releaseId);
    expect(snaps[0].evidencePageUrl).toBe('https://lumenpay.atlassian.net/wiki/spaces/PAYREQ/pages/777');
  });

  it('exports IEC 62304 traceability matrix CSV', async () => {
    const { db, atlassian, confluence, snapshot } = await setupFrozenSnapshot();
    const res = await exportEvidencePack(
      { db, atlassian, confluence },
      { snapshotId: snapshot.id, format: 'iec62304_csv', actorAccountId: 'grace' },
    );
    expect(res.filename).toContain('iec62304-matrix.csv');
    expect(res.content).toContain('REQ-1');
  });
});
