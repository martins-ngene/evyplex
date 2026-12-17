import type { GapStatus, LinkStatus, LinkType, ReleaseScopeInput, RuleId, Settings, Severity, TraceLinkDTO } from '../shared/types';
import type { RuleOverride } from '../rules/frameworks';
import type { GapRecord } from '../rules/gaps';
import type { RuleResult } from '../rules/rules';
import { inList, nullable, opt, parseJson, placeholders, toBool, type Db } from './db';

/* ------------------------------------------------------------------ */
/* Records                                                             */
/* ------------------------------------------------------------------ */

export interface ReleaseScopeRecord extends ReleaseScopeInput {
  id: string;
  totalCount?: number;
  createdAt: string;
  lastBuiltAt?: string;
}

export interface ChainRecord {
  id: string;
  releaseId: string;
  workItemKey: string;
  summary: string;
  completeness: number;
  hasBlockingGap: boolean;
  results: RuleResult[];
  builtAt: string;
  builtBy: string;
  links: TraceLinkDTO[];
}

export interface SnapshotRecord {
  id: string;
  releaseId: string;
  version: number;
  frozenAt: string;
  frozenBy: string;
  sha256: string;
  coveragePercent: number;
  totalChains: number;
  byteLength: number;
  chunkCount: number;
}

export interface PublicationRecord {
  snapshotId: string;
  pageId: string;
  pageUrl: string;
  spaceKey: string;
  publishedAt: string;
  publishedBy: string;
}

export interface GapFilter {
  severity?: Severity;
  status?: GapStatus;
  ruleId?: RuleId;
  ownerAccountId?: string;
}

/* ------------------------------------------------------------------ */
/* Settings + rule overrides                                           */
/* ------------------------------------------------------------------ */

export const settingsRepo = {
  async get(db: Db, scopeKey: string): Promise<Settings | undefined> {
    const rows = await db.query<{ settings_json: string }>('SELECT settings_json FROM settings WHERE scope_key = ?', [scopeKey]);
    return rows[0] ? parseJson<Settings | undefined>(rows[0].settings_json, undefined) : undefined;
  },
  async save(db: Db, scopeKey: string, settings: Settings, by: string, now: string): Promise<void> {
    await db.exec(
      `INSERT INTO settings (scope_key, settings_json, updated_at, updated_by) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json), updated_at = VALUES(updated_at), updated_by = VALUES(updated_by)`,
      [scopeKey, JSON.stringify(settings), now, by],
    );
  },
};

export const ruleOverridesRepo = {
  async list(db: Db, frameworkId: string): Promise<RuleOverride[]> {
    const rows = await db.query<{ rule_id: string; enabled: unknown; severity: string | null; params_json: string | null }>(
      'SELECT rule_id, enabled, severity, params_json FROM rule_overrides WHERE framework_id = ?',
      [frameworkId],
    );
    return rows.map((r) => ({
      ruleId: r.rule_id as RuleId,
      enabled: r.enabled === null || r.enabled === undefined ? undefined : toBool(r.enabled),
      severity: opt(r.severity) as Severity | undefined,
      params: r.params_json ? parseJson<Record<string, unknown>>(r.params_json, {}) : undefined,
    }));
  },
  async upsertMany(db: Db, frameworkId: string, overrides: RuleOverride[], by: string, now: string): Promise<void> {
    if (overrides.length === 0) return;
    const params = overrides.flatMap((o) => [
      frameworkId,
      o.ruleId,
      o.enabled === undefined ? null : o.enabled ? 1 : 0,
      nullable(o.severity),
      o.params ? JSON.stringify(o.params) : null,
      now,
      by,
    ]);
    await db.exec(
      `INSERT INTO rule_overrides (framework_id, rule_id, enabled, severity, params_json, updated_at, updated_by)
       VALUES ${placeholders(overrides.length, 7)}
       ON DUPLICATE KEY UPDATE enabled = VALUES(enabled), severity = VALUES(severity), params_json = VALUES(params_json),
         updated_at = VALUES(updated_at), updated_by = VALUES(updated_by)`,
      params,
    );
  },
};

/* ------------------------------------------------------------------ */
/* Release scopes                                                      */
/* ------------------------------------------------------------------ */

type ReleaseRow = {
  id: string;
  project_key: string;
  fix_version: string | null;
  period_start: string | null;
  period_end: string | null;
  framework_id: string;
  total_count: number | null;
  created_at: string;
  last_built_at: string | null;
};

const toRelease = (r: ReleaseRow): ReleaseScopeRecord => ({
  id: r.id,
  projectKey: r.project_key,
  fixVersion: opt(r.fix_version),
  periodStart: opt(r.period_start),
  periodEnd: opt(r.period_end),
  frameworkId: r.framework_id as ReleaseScopeRecord['frameworkId'],
  totalCount: opt(r.total_count) ?? undefined,
  createdAt: r.created_at,
  lastBuiltAt: opt(r.last_built_at),
});

export const releaseRepo = {
  async ensure(db: Db, id: string, scope: ReleaseScopeInput, now: string): Promise<void> {
    await db.exec(
      `INSERT INTO release_scopes (id, project_key, fix_version, period_start, period_end, framework_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE id = id`,
      [id, scope.projectKey, nullable(scope.fixVersion), nullable(scope.periodStart), nullable(scope.periodEnd), scope.frameworkId, now],
    );
  },
  async get(db: Db, id: string): Promise<ReleaseScopeRecord | undefined> {
    const rows = await db.query<ReleaseRow>('SELECT * FROM release_scopes WHERE id = ?', [id]);
    return rows[0] ? toRelease(rows[0]) : undefined;
  },
  async markBuilt(db: Db, id: string, totalCount: number, now: string): Promise<void> {
    await db.exec('UPDATE release_scopes SET total_count = ?, last_built_at = ? WHERE id = ?', [totalCount, now, id]);
  },
};

/* ------------------------------------------------------------------ */
/* Chains + links                                                      */
/* ------------------------------------------------------------------ */

type ChainRow = {
  id: string;
  release_id: string;
  work_item_key: string;
  summary: string;
  completeness: number;
  has_blocking_gap: unknown;
  results_json: string;
  built_at: string;
  built_by: string;
};
type LinkRow = {
  id: string;
  chain_id: string;
  position: number;
  type: string;
  ref: string;
  status: string;
  evidence_url: string | null;
  attributes_json: string;
  captured_at: string;
};

const toLink = (r: LinkRow): TraceLinkDTO => ({
  id: r.id,
  chainId: r.chain_id,
  type: r.type as LinkType,
  ref: r.ref,
  status: r.status as LinkStatus,
  evidenceUrl: opt(r.evidence_url),
  attributes: parseJson<Record<string, unknown>>(r.attributes_json, {}),
  capturedAt: r.captured_at,
});

async function attachLinks(db: Db, rows: ChainRow[]): Promise<ChainRecord[]> {
  if (rows.length === 0) return [];
  const ids = rows.map((r) => r.id);
  const links = await db.query<LinkRow>(`SELECT * FROM trace_links WHERE chain_id IN ${inList(ids.length)} ORDER BY chain_id, position`, ids);
  const byChain = new Map<string, TraceLinkDTO[]>();
  for (const l of links) {
    const list = byChain.get(l.chain_id) ?? [];
    list.push(toLink(l));
    byChain.set(l.chain_id, list);
  }
  return rows.map((r) => ({
    id: r.id,
    releaseId: r.release_id,
    workItemKey: r.work_item_key,
    summary: r.summary,
    completeness: Number(r.completeness),
    hasBlockingGap: toBool(r.has_blocking_gap),
    results: parseJson<RuleResult[]>(r.results_json, []),
    builtAt: r.built_at,
    builtBy: r.built_by,
    links: byChain.get(r.id) ?? [],
  }));
}

export const chainRepo = {
  async save(db: Db, c: ChainRecord): Promise<void> {
    await db.exec(
      `INSERT INTO trace_chains (id, release_id, work_item_key, summary, completeness, has_blocking_gap, results_json, built_at, built_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE summary = VALUES(summary), completeness = VALUES(completeness), has_blocking_gap = VALUES(has_blocking_gap),
         results_json = VALUES(results_json), built_at = VALUES(built_at), built_by = VALUES(built_by)`,
      [c.id, c.releaseId, c.workItemKey, c.summary.slice(0, 1024), c.completeness, c.hasBlockingGap ? 1 : 0, JSON.stringify(c.results), c.builtAt, c.builtBy],
    );
    // Links are a cache of the latest build (not evidence of record; snapshots are).
    await db.exec('DELETE FROM trace_links WHERE chain_id = ?', [c.id]);
    if (c.links.length) {
      await db.exec(
        `INSERT INTO trace_links (id, chain_id, position, type, ref, status, evidence_url, attributes_json, captured_at)
         VALUES ${placeholders(c.links.length, 9)}`,
        c.links.flatMap((l, i) => [l.id, c.id, i, l.type, l.ref.slice(0, 512), l.status, nullable(l.evidenceUrl), JSON.stringify(l.attributes ?? {}), l.capturedAt]),
      );
    }
  },
  async setBlocking(db: Db, chainId: string, hasBlockingGap: boolean): Promise<void> {
    await db.exec('UPDATE trace_chains SET has_blocking_gap = ? WHERE id = ?', [hasBlockingGap ? 1 : 0, chainId]);
  },
  async listByRelease(db: Db, releaseId: string): Promise<ChainRecord[]> {
    const rows = await db.query<ChainRow>('SELECT * FROM trace_chains WHERE release_id = ? ORDER BY work_item_key', [releaseId]);
    return attachLinks(db, rows);
  },
  async get(db: Db, id: string): Promise<ChainRecord | undefined> {
    const rows = await db.query<ChainRow>('SELECT * FROM trace_chains WHERE id = ?', [id]);
    return (await attachLinks(db, rows))[0];
  },
  async latestForWorkItem(db: Db, workItemKey: string): Promise<ChainRecord | undefined> {
    const rows = await db.query<ChainRow>('SELECT * FROM trace_chains WHERE work_item_key = ? ORDER BY built_at DESC LIMIT 1', [workItemKey]);
    return (await attachLinks(db, rows))[0];
  },
  async keysByRelease(db: Db, releaseId: string): Promise<string[]> {
    const rows = await db.query<{ work_item_key: string }>('SELECT work_item_key FROM trace_chains WHERE release_id = ?', [releaseId]);
    return rows.map((r) => r.work_item_key);
  },
};

/* ------------------------------------------------------------------ */
/* Gaps + gap events                                                   */
/* ------------------------------------------------------------------ */

type GapRow = {
  id: string;
  chain_id: string;
  release_id: string;
  work_item_key: string;
  rule_id: string;
  severity: string;
  status: string;
  reason: string;
  no_access: unknown;
  owner_account_id: string | null;
  justification: string | null;
  decided_by: string | null;
  decided_at: string | null;
  resolution: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
};

export const toGap = (r: GapRow): GapRecord => ({
  id: r.id,
  chainId: r.chain_id,
  workItemKey: r.work_item_key,
  ruleId: r.rule_id as RuleId,
  severity: r.severity as Severity,
  status: r.status as GapStatus,
  reason: r.reason,
  noAccess: toBool(r.no_access),
  ownerAccountId: opt(r.owner_account_id),
  justification: opt(r.justification),
  decidedByAccountId: opt(r.decided_by),
  decidedAt: opt(r.decided_at),
  resolution: opt(r.resolution) as GapRecord['resolution'],
  resolvedAt: opt(r.resolved_at),
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

const GAP_COLS = 17;
const gapParams = (g: GapRecord, releaseId: string) => [
  g.id,
  g.chainId,
  releaseId,
  g.workItemKey,
  g.ruleId,
  g.severity,
  g.status,
  g.reason.slice(0, 1024),
  g.noAccess ? 1 : 0,
  nullable(g.ownerAccountId),
  nullable(g.justification),
  nullable(g.decidedByAccountId),
  nullable(g.decidedAt),
  nullable(g.resolution),
  nullable(g.resolvedAt),
  g.createdAt,
  g.updatedAt,
];

export const gapRepo = {
  async upsertMany(db: Db, releaseId: string, gaps: GapRecord[]): Promise<void> {
    if (gaps.length === 0) return;
    await db.exec(
      `INSERT INTO gaps (id, chain_id, release_id, work_item_key, rule_id, severity, status, reason, no_access, owner_account_id,
         justification, decided_by, decided_at, resolution, resolved_at, created_at, updated_at)
       VALUES ${placeholders(gaps.length, GAP_COLS)}
       ON DUPLICATE KEY UPDATE severity = VALUES(severity), status = VALUES(status), reason = VALUES(reason), no_access = VALUES(no_access),
         owner_account_id = VALUES(owner_account_id), justification = VALUES(justification), decided_by = VALUES(decided_by),
         decided_at = VALUES(decided_at), resolution = VALUES(resolution), resolved_at = VALUES(resolved_at), updated_at = VALUES(updated_at)`,
      gaps.flatMap((g) => gapParams(g, releaseId)),
    );
  },
  async get(db: Db, id: string): Promise<(GapRecord & { releaseId: string }) | undefined> {
    const rows = await db.query<GapRow>('SELECT * FROM gaps WHERE id = ?', [id]);
    return rows[0] ? { ...toGap(rows[0]), releaseId: rows[0].release_id } : undefined;
  },
  async listByChain(db: Db, chainId: string): Promise<GapRecord[]> {
    return (await db.query<GapRow>('SELECT * FROM gaps WHERE chain_id = ?', [chainId])).map(toGap);
  },
  async listByRelease(db: Db, releaseId: string, f: GapFilter = {}): Promise<GapRecord[]> {
    const where = ['release_id = ?'];
    const params: unknown[] = [releaseId];
    if (f.severity) (where.push('severity = ?'), params.push(f.severity));
    if (f.status) (where.push('status = ?'), params.push(f.status));
    if (f.ruleId) (where.push('rule_id = ?'), params.push(f.ruleId));
    if (f.ownerAccountId) (where.push('owner_account_id = ?'), params.push(f.ownerAccountId));
    const rows = await db.query<GapRow>(
      `SELECT * FROM gaps WHERE ${where.join(' AND ')}
       ORDER BY FIELD(severity, 'critical', 'high', 'medium', 'low'), work_item_key, rule_id`,
      params,
    );
    return rows.map(toGap);
  },
  async appendEvent(db: Db, gapId: string, action: string, actor: string | null, at: string, details?: Record<string, unknown>): Promise<void> {
    await db.exec('INSERT INTO gap_events (gap_id, action, actor_account_id, at, details_json) VALUES (?, ?, ?, ?, ?)', [
      gapId,
      action,
      actor,
      at,
      details ? JSON.stringify(details) : null,
    ]);
  },
};

/* ------------------------------------------------------------------ */
/* Snapshots: INSERT-ONLY. Do not add update or delete functions.      */
/* ------------------------------------------------------------------ */

type SnapshotRow = {
  id: string;
  release_id: string;
  version: number;
  frozen_at: string;
  frozen_by: string;
  sha256: string;
  coverage_percent: number;
  total_chains: number;
  byte_length: number;
  chunk_count: number;
};

const toSnapshot = (r: SnapshotRow): SnapshotRecord => ({
  id: r.id,
  releaseId: r.release_id,
  version: Number(r.version),
  frozenAt: r.frozen_at,
  frozenBy: r.frozen_by,
  sha256: r.sha256,
  coveragePercent: Number(r.coverage_percent),
  totalChains: Number(r.total_chains),
  byteLength: Number(r.byte_length),
  chunkCount: Number(r.chunk_count),
});

export const snapshotRepo = {
  async nextVersion(db: Db, releaseId: string): Promise<number> {
    const rows = await db.query<{ v: number | null }>('SELECT MAX(version) AS v FROM snapshots WHERE release_id = ?', [releaseId]);
    return Number(rows[0]?.v ?? 0) + 1;
  },
  /** Chunks first, header last: a snapshot row only exists once all its content does. */
  async insert(db: Db, s: SnapshotRecord, chunks: string[]): Promise<void> {
    for (let seq = 0; seq < chunks.length; seq++) {
      await db.exec('INSERT INTO snapshot_chunks (snapshot_id, seq, content) VALUES (?, ?, ?)', [s.id, seq, chunks[seq]]);
    }
    await db.exec(
      `INSERT INTO snapshots (id, release_id, version, frozen_at, frozen_by, sha256, coverage_percent, total_chains, byte_length, chunk_count)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [s.id, s.releaseId, s.version, s.frozenAt, s.frozenBy, s.sha256, s.coveragePercent, s.totalChains, s.byteLength, s.chunkCount],
    );
  },
  async get(db: Db, id: string): Promise<SnapshotRecord | undefined> {
    const rows = await db.query<SnapshotRow>('SELECT * FROM snapshots WHERE id = ?', [id]);
    return rows[0] ? toSnapshot(rows[0]) : undefined;
  },
  async listByRelease(db: Db, releaseId: string): Promise<SnapshotRecord[]> {
    return (await db.query<SnapshotRow>('SELECT * FROM snapshots WHERE release_id = ? ORDER BY version DESC', [releaseId])).map(toSnapshot);
  },
  async latestByRelease(db: Db, releaseId: string): Promise<SnapshotRecord | undefined> {
    const rows = await db.query<SnapshotRow>('SELECT * FROM snapshots WHERE release_id = ? ORDER BY version DESC LIMIT 1', [releaseId]);
    return rows[0] ? toSnapshot(rows[0]) : undefined;
  },
  async chunks(db: Db, id: string): Promise<string[]> {
    const rows = await db.query<{ seq: number; content: string }>('SELECT seq, content FROM snapshot_chunks WHERE snapshot_id = ? ORDER BY seq', [id]);
    return rows.map((r) => r.content);
  },
  async insertPublication(db: Db, p: PublicationRecord): Promise<void> {
    await db.exec(
      'INSERT INTO snapshot_publications (snapshot_id, page_id, page_url, space_key, published_at, published_by) VALUES (?, ?, ?, ?, ?, ?)',
      [p.snapshotId, p.pageId, p.pageUrl, p.spaceKey, p.publishedAt, p.publishedBy],
    );
  },
  async latestPublications(db: Db, snapshotIds: string[]): Promise<Map<string, PublicationRecord>> {
    const out = new Map<string, PublicationRecord>();
    if (snapshotIds.length === 0) return out;
    const rows = await db.query<{ snapshot_id: string; page_id: string; page_url: string; space_key: string; published_at: string; published_by: string }>(
      `SELECT snapshot_id, page_id, page_url, space_key, published_at, published_by FROM snapshot_publications
       WHERE snapshot_id IN ${inList(snapshotIds.length)} ORDER BY id`,
      snapshotIds,
    );
    for (const r of rows) {
      out.set(r.snapshot_id, {
        snapshotId: r.snapshot_id,
        pageId: r.page_id,
        pageUrl: r.page_url,
        spaceKey: r.space_key,
        publishedAt: r.published_at,
        publishedBy: r.published_by,
      });
    }
    return out;
  },
};
