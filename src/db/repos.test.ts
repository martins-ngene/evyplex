import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MemoryDb } from './memoryDb';
import { MIGRATIONS } from './migrations';
import { chainRepo, gapRepo, releaseRepo, ruleOverridesRepo, settingsRepo, snapshotRepo } from './repos';

const NOW = '2026-12-17T10:00:00.000Z';

describe('schema migrations', () => {
  it('defines unique ordered migration names and CREATE TABLE IF NOT EXISTS statements', () => {
    const names = MIGRATIONS.map(([n]) => n);
    expect(new Set(names).size).toBe(names.length);
    for (const [, ddl] of MIGRATIONS) {
      expect(ddl).toMatch(/^CREATE TABLE IF NOT EXISTS \w+/);
    }
  });

  it('has zero UPDATE or DELETE paths on snapshots, snapshot_chunks, snapshot_publications or gap_events', () => {
    const reposSource = readFileSync(join(__dirname, 'repos.ts'), 'utf8');
    expect(reposSource).not.toMatch(/UPDATE\s+snapshots\b/i);
    expect(reposSource).not.toMatch(/DELETE\s+FROM\s+snapshots\b/i);
    expect(reposSource).not.toMatch(/UPDATE\s+snapshot_chunks\b/i);
    expect(reposSource).not.toMatch(/DELETE\s+FROM\s+snapshot_chunks\b/i);
    expect(reposSource).not.toMatch(/UPDATE\s+snapshot_publications\b/i);
    expect(reposSource).not.toMatch(/DELETE\s+FROM\s+snapshot_publications\b/i);
    expect(reposSource).not.toMatch(/UPDATE\s+gap_events\b/i);
    expect(reposSource).not.toMatch(/DELETE\s+FROM\s+gap_events\b/i);
  });
});

describe('repositories over MemoryDb', () => {
  it('saves and updates settings by scope key', async () => {
    const db = new MemoryDb();
    expect(await settingsRepo.get(db, 'global')).toBeUndefined();
    const s = {
      onboarded: true,
      defaultFrameworkId: 'soc2-cc8' as const,
      requirementSource: { mode: 'confluence_space' as const, value: 'PAYREQ' },
      prodEnvironmentName: 'production',
      approvalSource: 'jira_approval' as const,
    };
    await settingsRepo.save(db, 'global', s, 'acc-1', NOW);
    expect(await settingsRepo.get(db, 'global')).toEqual(s);

    const s2 = { ...s, prodEnvironmentName: 'prod-eu' };
    await settingsRepo.save(db, 'global', s2, 'acc-1', NOW);
    expect((await settingsRepo.get(db, 'global'))?.prodEnvironmentName).toBe('prod-eu');
  });

  it('upserts and lists rule overrides per framework', async () => {
    const db = new MemoryDb();
    await ruleOverridesRepo.upsertMany(
      db,
      'soc2-cc8',
      [
        { ruleId: 'R-WINDOW', enabled: true, severity: 'medium', params: { tz: 'UTC' } },
        { ruleId: 'R-REQ', enabled: true, severity: 'critical' },
      ],
      'acc-1',
      NOW,
    );
    const list = await ruleOverridesRepo.list(db, 'soc2-cc8');
    expect(list).toHaveLength(2);
    expect(list.find((r) => r.ruleId === 'R-WINDOW')).toEqual({
      ruleId: 'R-WINDOW',
      enabled: true,
      severity: 'medium',
      params: { tz: 'UTC' },
    });
  });

  it('persists release scopes, trace chains with links, and gaps with severity ordering', async () => {
    const db = new MemoryDb();
    await releaseRepo.ensure(
      db,
      'rel-1',
      { projectKey: 'PAY', fixVersion: '2.4', frameworkId: 'soc2-cc8' },
      NOW,
    );
    await releaseRepo.markBuilt(db, 'rel-1', 2, NOW);
    expect(await releaseRepo.get(db, 'rel-1')).toMatchObject({
      id: 'rel-1',
      projectKey: 'PAY',
      fixVersion: '2.4',
      totalCount: 2,
      lastBuiltAt: NOW,
    });

    await chainRepo.save(db, {
      id: 'rel-1|PAY-1',
      releaseId: 'rel-1',
      workItemKey: 'PAY-1',
      summary: 'Add settlement webhook',
      completeness: 0.8333,
      hasBlockingGap: true,
      results: [{ ruleId: 'R-REVIEW', passed: false, outcome: 'fail', severity: 'critical', reason: 'Self-approved', evidenceUrls: [] }],
      builtAt: NOW,
      builtBy: 'acc-1',
      links: [
        {
          id: 'rel-1|PAY-1|work_item|0',
          chainId: 'rel-1|PAY-1',
          type: 'work_item',
          ref: 'PAY-1',
          status: 'ok',
          evidenceUrl: 'https://example.atlassian.net/browse/PAY-1',
          attributes: { summary: 'Add settlement webhook' },
          capturedAt: NOW,
        },
        {
          id: 'rel-1|PAY-1|review|1',
          chainId: 'rel-1|PAY-1',
          type: 'review',
          ref: 'PR-12',
          status: 'failed',
          attributes: {},
          capturedAt: NOW,
        },
      ],
    });

    const loaded = await chainRepo.get(db, 'rel-1|PAY-1');
    expect(loaded?.links.map((l) => l.type)).toEqual(['work_item', 'review']);
    expect(await chainRepo.keysByRelease(db, 'rel-1')).toEqual(['PAY-1']);

    await gapRepo.upsertMany(db, 'rel-1', [
      {
        id: 'rel-1|PAY-1|R-DEPLOY',
        chainId: 'rel-1|PAY-1',
        workItemKey: 'PAY-1',
        ruleId: 'R-DEPLOY',
        severity: 'medium',
        status: 'open',
        reason: 'Missing prod deploy',
        noAccess: false,
        createdAt: NOW,
        updatedAt: NOW,
      },
      {
        id: 'rel-1|PAY-1|R-REVIEW',
        chainId: 'rel-1|PAY-1',
        workItemKey: 'PAY-1',
        ruleId: 'R-REVIEW',
        severity: 'critical',
        status: 'open',
        reason: 'Self-approved',
        noAccess: false,
        createdAt: NOW,
        updatedAt: NOW,
      },
    ]);
    await gapRepo.appendEvent(db, 'rel-1|PAY-1|R-REVIEW', 'created', 'acc-1', NOW);

    const allGaps = await gapRepo.listByRelease(db, 'rel-1');
    expect(allGaps.map((g) => g.severity)).toEqual(['critical', 'medium']);
    const critOnly = await gapRepo.listByRelease(db, 'rel-1', { severity: 'critical' });
    expect(critOnly).toHaveLength(1);
  });

  it('inserts chunked snapshots and publications strictly insert-only with monotonic versions', async () => {
    const db = new MemoryDb();
    expect(await snapshotRepo.nextVersion(db, 'rel-1')).toBe(1);
    await snapshotRepo.insert(
      db,
      {
        id: 'snap-1',
        releaseId: 'rel-1',
        version: 1,
        frozenAt: NOW,
        frozenBy: 'acc-1',
        sha256: 'a'.repeat(64),
        coveragePercent: 100,
        totalChains: 38,
        byteLength: 10,
        chunkCount: 2,
      },
      ['{"a":', '1}'],
    );
    expect(await snapshotRepo.nextVersion(db, 'rel-1')).toBe(2);
    expect((await snapshotRepo.chunks(db, 'snap-1')).join('')).toBe('{"a":1}');

    await snapshotRepo.insertPublication(db, {
      snapshotId: 'snap-1',
      pageId: '9001',
      pageUrl: 'https://example.atlassian.net/wiki/spaces/PAY/pages/9001',
      spaceKey: 'PAY',
      publishedAt: NOW,
      publishedBy: 'acc-1',
    });
    const pubs = await snapshotRepo.latestPublications(db, ['snap-1']);
    expect(pubs.get('snap-1')?.pageId).toBe('9001');

    await expect(db.exec('UPDATE snapshots SET sha256 = ? WHERE id = ?', ['b'.repeat(64), 'snap-1'])).rejects.toThrow(/Immutable/);
    await expect(db.exec('DELETE FROM snapshot_chunks WHERE snapshot_id = ?', ['snap-1'])).rejects.toThrow(/Immutable/);
  });
});
