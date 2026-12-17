import { migrationRunner } from '@forge/sql';

/**
 * Forge SQL schema (MySQL-compatible). Timestamps are stored as ISO-8601 UTC
 * strings so they round-trip into canonical snapshot JSON unchanged.
 *
 * Immutability: snapshots, snapshot_chunks, snapshot_publications and
 * gap_events are insert-only. No code path issues UPDATE or DELETE on them.
 *
 * Migrations are append-only: never edit a shipped migration, add a new one.
 */
export const MIGRATIONS: Array<[name: string, ddl: string]> = [
  [
    'v001_settings',
    `CREATE TABLE IF NOT EXISTS settings (
      scope_key VARCHAR(100) NOT NULL PRIMARY KEY,
      settings_json TEXT NOT NULL,
      updated_at VARCHAR(30) NOT NULL,
      updated_by VARCHAR(128) NOT NULL
    )`,
  ],
  [
    'v002_rule_overrides',
    `CREATE TABLE IF NOT EXISTS rule_overrides (
      framework_id VARCHAR(32) NOT NULL,
      rule_id VARCHAR(32) NOT NULL,
      enabled TINYINT(1) NULL,
      severity VARCHAR(16) NULL,
      params_json TEXT NULL,
      updated_at VARCHAR(30) NOT NULL,
      updated_by VARCHAR(128) NOT NULL,
      PRIMARY KEY (framework_id, rule_id)
    )`,
  ],
  [
    'v003_release_scopes',
    `CREATE TABLE IF NOT EXISTS release_scopes (
      id VARCHAR(64) NOT NULL PRIMARY KEY,
      project_key VARCHAR(64) NOT NULL,
      fix_version VARCHAR(255) NULL,
      period_start VARCHAR(10) NULL,
      period_end VARCHAR(10) NULL,
      framework_id VARCHAR(32) NOT NULL,
      total_count INT NULL,
      created_at VARCHAR(30) NOT NULL,
      last_built_at VARCHAR(30) NULL,
      INDEX idx_release_scopes_project (project_key)
    )`,
  ],
  [
    'v004_trace_chains',
    `CREATE TABLE IF NOT EXISTS trace_chains (
      id VARCHAR(200) NOT NULL PRIMARY KEY,
      release_id VARCHAR(64) NOT NULL,
      work_item_key VARCHAR(64) NOT NULL,
      summary VARCHAR(1024) NOT NULL,
      completeness DOUBLE NOT NULL,
      has_blocking_gap TINYINT(1) NOT NULL,
      results_json MEDIUMTEXT NOT NULL,
      built_at VARCHAR(30) NOT NULL,
      built_by VARCHAR(128) NOT NULL,
      INDEX idx_trace_chains_release (release_id),
      INDEX idx_trace_chains_item (work_item_key)
    )`,
  ],
  [
    'v005_trace_links',
    `CREATE TABLE IF NOT EXISTS trace_links (
      id VARCHAR(255) NOT NULL PRIMARY KEY,
      chain_id VARCHAR(200) NOT NULL,
      position INT NOT NULL,
      type VARCHAR(32) NOT NULL,
      ref VARCHAR(512) NOT NULL,
      status VARCHAR(16) NOT NULL,
      evidence_url VARCHAR(2048) NULL,
      attributes_json TEXT NOT NULL,
      captured_at VARCHAR(30) NOT NULL,
      INDEX idx_trace_links_chain (chain_id)
    )`,
  ],
  [
    'v006_gaps',
    `CREATE TABLE IF NOT EXISTS gaps (
      id VARCHAR(255) NOT NULL PRIMARY KEY,
      chain_id VARCHAR(200) NOT NULL,
      release_id VARCHAR(64) NOT NULL,
      work_item_key VARCHAR(64) NOT NULL,
      rule_id VARCHAR(32) NOT NULL,
      severity VARCHAR(16) NOT NULL,
      status VARCHAR(16) NOT NULL,
      reason VARCHAR(1024) NOT NULL,
      no_access TINYINT(1) NOT NULL DEFAULT 0,
      owner_account_id VARCHAR(128) NULL,
      justification TEXT NULL,
      decided_by VARCHAR(128) NULL,
      decided_at VARCHAR(30) NULL,
      resolution VARCHAR(16) NULL,
      resolved_at VARCHAR(30) NULL,
      created_at VARCHAR(30) NOT NULL,
      updated_at VARCHAR(30) NOT NULL,
      INDEX idx_gaps_release (release_id),
      INDEX idx_gaps_chain (chain_id),
      INDEX idx_gaps_item (work_item_key)
    )`,
  ],
  [
    'v007_gap_events',
    `CREATE TABLE IF NOT EXISTS gap_events (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      gap_id VARCHAR(255) NOT NULL,
      action VARCHAR(32) NOT NULL,
      actor_account_id VARCHAR(128) NULL,
      at VARCHAR(30) NOT NULL,
      details_json TEXT NULL,
      INDEX idx_gap_events_gap (gap_id)
    )`,
  ],
  [
    'v008_snapshots',
    `CREATE TABLE IF NOT EXISTS snapshots (
      id VARCHAR(64) NOT NULL PRIMARY KEY,
      release_id VARCHAR(64) NOT NULL,
      version INT NOT NULL,
      frozen_at VARCHAR(30) NOT NULL,
      frozen_by VARCHAR(128) NOT NULL,
      sha256 CHAR(64) NOT NULL,
      coverage_percent DOUBLE NOT NULL,
      total_chains INT NOT NULL,
      byte_length BIGINT NOT NULL,
      chunk_count INT NOT NULL,
      UNIQUE KEY uq_snapshots_release_version (release_id, version)
    )`,
  ],
  [
    'v009_snapshot_chunks',
    `CREATE TABLE IF NOT EXISTS snapshot_chunks (
      snapshot_id VARCHAR(64) NOT NULL,
      seq INT NOT NULL,
      content MEDIUMTEXT NOT NULL,
      PRIMARY KEY (snapshot_id, seq)
    )`,
  ],
  [
    'v010_snapshot_publications',
    `CREATE TABLE IF NOT EXISTS snapshot_publications (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      snapshot_id VARCHAR(64) NOT NULL,
      page_id VARCHAR(64) NOT NULL,
      page_url VARCHAR(2048) NOT NULL,
      space_key VARCHAR(255) NOT NULL,
      published_at VARCHAR(30) NOT NULL,
      published_by VARCHAR(128) NOT NULL,
      INDEX idx_snapshot_publications_snapshot (snapshot_id)
    )`,
  ],
];

let applied: Promise<string[]> | null = null;

/** Idempotent; memoised per function instance. Called on install/upgrade and before first DB use. */
export function ensureSchema(): Promise<string[]> {
  if (!applied) {
    let runner = migrationRunner;
    for (const [name, ddl] of MIGRATIONS) runner = runner.enqueue(name, ddl);
    applied = runner.run().catch((e) => {
      applied = null;
      throw e;
    });
  }
  return applied;
}
