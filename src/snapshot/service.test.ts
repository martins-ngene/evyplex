import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildChainsBatch } from '../chains/build';
import { MemoryDb } from '../db/memoryDb';
import type { ReleaseScopeInput } from '../shared/types';
import { sha256Hex } from './canonical';
import { freezeSnapshot, listSnapshots, loadVerifiedSnapshotPayload, verifySnapshot } from './service';

async function seedRelease(db: MemoryDb) {
  const scope: ReleaseScopeInput = { projectKey: 'PAY', fixVersion: '2.4', frameworkId: 'soc2-cc8' };
  const res = await buildChainsBatch(
    {
      db,
      now: () => '2026-12-17T10:00:00.000Z',
      atlassian: {
        listProjectReleases: async () => [],
        searchScopeWorkItems: async () => ({
          totalCount: 2,
          items: [
            {
              ari: 'ari:cloud:jira:lumen:issue/1',
              workItem: { key: 'PAY-1', summary: 'Ledger settlement', url: 'https://x/browse/PAY-1' },
              jiraRequirements: [
                { ref: 'REQ-1', url: 'https://x/browse/REQ-1', title: 'Req 1', kind: 'jira_issue', approved: true },
              ],
              approvals: [
                {
                  ref: 'ap-1',
                  url: 'https://x/browse/PAY-1#approval',
                  source: 'jira_approval',
                  status: 'approved',
                  approverAccountIds: ['cto'],
                  approvedAt: '2026-12-10T09:00:00.000Z',
                },
              ],
              testEvidence: [],
              requirementsAccess: 'ok',
              approvalsAccess: 'ok',
            },
            {
              ari: 'ari:cloud:jira:lumen:issue/2',
              workItem: { key: 'PAY-2', summary: 'Hotfix retry', url: 'https://x/browse/PAY-2' },
              jiraRequirements: [],
              approvals: [],
              testEvidence: [],
              requirementsAccess: 'ok',
              approvalsAccess: 'ok',
            },
          ],
        }),
        getWorkItem: async () => {
          throw new Error('unused');
        },
        filterVisibleWorkItems: async (k) => new Set(k),
      },
      twg: {
        executePersistedQuery: async () => ({ nodes: [], pageInfo: { hasNextPage: false }, httpStatus: 200 }),
      },
    },
    { scope, actorAccountId: 'grace' },
  );
  return res.releaseId;
}

describe('snapshot freeze & verify (Lane C)', () => {
  it('freezes multi-chunk canonical JSON, verifies match, and creates version 2 on subsequent freeze without editing v1', async () => {
    const db = new MemoryDb();
    const releaseId = await seedRelease(db);

    const v1 = await freezeSnapshot(db, {
      releaseId,
      actorAccountId: 'grace',
      now: () => '2026-12-17T12:00:00.000Z',
      chunkBytes: 128, // force multi-chunk storage
    });
    expect(v1.snapshot.version).toBe(1);
    expect(v1.snapshot.sha256).toBe(sha256Hex(v1.canonicalJson));

    const ver1 = await verifySnapshot(db, v1.snapshot.id, () => '2026-12-17T12:05:00.000Z');
    expect(ver1).toMatchObject({
      snapshotId: v1.snapshot.id,
      match: true,
      storedSha256: v1.snapshot.sha256,
      computedSha256: v1.snapshot.sha256,
    });

    // Freezing again creates v2; v1 stays untouched
    const v2 = await freezeSnapshot(db, {
      releaseId,
      actorAccountId: 'grace',
      now: () => '2026-12-17T13:00:00.000Z',
    });
    expect(v2.snapshot.version).toBe(2);
    expect(v2.snapshot.sha256).not.toBe(v1.snapshot.sha256);

    const all = await listSnapshots(db, releaseId);
    expect(all.map((s) => s.version)).toEqual([2, 1]);
    expect((await verifySnapshot(db, v1.snapshot.id)).match).toBe(true);
  });

  it('detects tampering when stored snapshot JSON is altered (QA 14.3)', async () => {
    const db = new MemoryDb();
    const releaseId = await seedRelease(db);
    const { snapshot } = await freezeSnapshot(db, {
      releaseId,
      actorAccountId: 'grace',
      now: () => '2026-12-17T12:00:00.000Z',
      chunkBytes: 256,
    });

    db.tamperChunkForTest(snapshot.id, 0, '{"tampered":true}');
    const check = await verifySnapshot(db, snapshot.id);
    expect(check.match).toBe(false);
    expect(check.computedSha256).not.toBe(check.storedSha256);

    await expect(loadVerifiedSnapshotPayload(db, snapshot.id)).rejects.toThrow(/failed integrity verification/);
  });

  it('contains no UPDATE or DELETE SQL in src/snapshot/', () => {
    const src = readFileSync(join(__dirname, 'service.ts'), 'utf8');
    expect(src).not.toMatch(/\bUPDATE\b|\bDELETE\b/i);
  });
});
