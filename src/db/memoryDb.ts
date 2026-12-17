import type { Db } from './db';

/**
 * Lightweight MySQL-subset in-memory Db for fast unit and integration tests
 * across repositories, snapshot freeze/verify, chain builder, resolvers, and Rovo actions.
 *
 * Also enforces snapshot immutability at the SQL layer during tests: any UPDATE or DELETE
 * targeting snapshots, snapshot_chunks, snapshot_publications, or gap_events throws immediately.
 */

type Row = Record<string, unknown>;

const IMMUTABLE_TABLES = new Set([
  'snapshots',
  'snapshot_chunks',
  'snapshot_publications',
  'gap_events',
]);

const PRIMARY_KEYS: Record<string, string[]> = {
  settings: ['scope_key'],
  rule_overrides: ['framework_id', 'rule_id'],
  release_scopes: ['id'],
  trace_chains: ['id'],
  trace_links: ['id'],
  gaps: ['id'],
  gap_events: ['id'],
  snapshots: ['id'],
  snapshot_chunks: ['snapshot_id', 'seq'],
  snapshot_publications: ['id'],
};

const UNIQUE_KEYS: Record<string, string[][]> = {
  snapshots: [['release_id', 'version']],
};

const AUTO_INCREMENT_COL: Record<string, string> = {
  gap_events: 'id',
  snapshot_publications: 'id',
};

export class MemoryDb implements Db {
  private readonly tables = new Map<string, Row[]>();
  private readonly seq = new Map<string, number>();

  constructor() {
    for (const table of Object.keys(PRIMARY_KEYS)) {
      this.tables.set(table, []);
    }
  }

  /** Test-only helper to simulate bit-rot / tampering in snapshot_chunks (QA 14.3). */
  tamperChunkForTest(snapshotId: string, seq: number, newContent: string): void {
    const rows = this.table('snapshot_chunks');
    const row = rows.find((r) => r.snapshot_id === snapshotId && Number(r.seq) === seq);
    if (!row) throw new Error(`Chunk ${snapshotId}#${seq} not found`);
    row.content = newContent;
  }

  private table(name: string): Row[] {
    let t = this.tables.get(name);
    if (!t) {
      t = [];
      this.tables.set(name, t);
    }
    return t;
  }

  async query<T = Row>(statement: string, params: unknown[] = []): Promise<T[]> {
    const sql = statement.replace(/\s+/g, ' ').trim();
    const m = /^SELECT (.+?) FROM (\w+)(?: WHERE (.+?))?(?: ORDER BY (.+?))?(?: LIMIT (\d+))?$/i.exec(sql);
    if (!m) throw new Error(`MemoryDb unsupported SELECT: ${sql}`);

    const [, selectExpr, tableName, whereExpr, orderExpr, limitExpr] = m;
    let pIdx = 0;
    const rows = this.table(tableName).filter((row) => {
      if (!whereExpr) return true;
      const { match, consumed } = evalWhere(row, whereExpr, params.slice(pIdx));
      if (pIdx === 0) pIdx = consumed; // advance once? Wait: filter runs per row!
      return match;
    });
    // Re-filter properly passing same params slice per row:
    const filtered = whereExpr
      ? this.table(tableName).filter((row) => evalWhere(row, whereExpr, params).match)
      : [...rows];

    // Aggregate: SELECT MAX(version) AS v
    const maxMatch = /^MAX\((\w+)\)\s+AS\s+(\w+)$/i.exec(selectExpr.trim());
    if (maxMatch) {
      const [, col, alias] = maxMatch;
      let max: number | null = null;
      for (const r of filtered) {
        const v = r[col];
        if (v !== null && v !== undefined) {
          const n = Number(v);
          if (max === null || n > max) max = n;
        }
      }
      return [{ [alias]: max } as unknown as T];
    }

    if (orderExpr) {
      filtered.sort((a, b) => compareOrder(a, b, orderExpr));
    }

    const limited = limitExpr ? filtered.slice(0, Number(limitExpr)) : filtered;
    if (selectExpr.trim() === '*') {
      return limited.map((r) => ({ ...r }) as unknown as T);
    }
    const cols = selectExpr.split(',').map((c) => c.trim());
    return limited.map((r) => {
      const out: Row = {};
      for (const c of cols) out[c] = r[c];
      return out as unknown as T;
    });
  }

  async exec(statement: string, params: unknown[] = []): Promise<{ affectedRows: number }> {
    const sql = statement.replace(/\s+/g, ' ').trim();

    if (/^INSERT INTO /i.test(sql)) {
      return this.execInsert(sql, params);
    }
    if (/^UPDATE (\w+)/i.test(sql)) {
      return this.execUpdate(sql, params);
    }
    if (/^DELETE FROM (\w+)/i.test(sql)) {
      return this.execDelete(sql, params);
    }
    throw new Error(`MemoryDb unsupported EXEC: ${sql}`);
  }

  private execInsert(sql: string, params: unknown[]): { affectedRows: number } {
    const m = /^INSERT INTO (\w+)\s*\(([^)]+)\)\s*VALUES\s*(.+?)(?:\s+ON DUPLICATE KEY UPDATE\s+(.+))?$/i.exec(sql);
    if (!m) throw new Error(`MemoryDb bad INSERT: ${sql}`);
    const [, tableName, colsPart, valuesPart, dupPart] = m;
    const cols = colsPart.split(',').map((c) => c.trim());
    const tupleCount = (valuesPart.match(/\([^)]+\)/g) ?? []).length;
    if (tupleCount * cols.length !== params.length) {
      throw new Error(`Param count mismatch for ${tableName}: expected ${tupleCount * cols.length}, got ${params.length}`);
    }

    const rows = this.table(tableName);
    const pkCols = PRIMARY_KEYS[tableName] ?? [];
    const uqSets = UNIQUE_KEYS[tableName] ?? [];
    const autoCol = AUTO_INCREMENT_COL[tableName];
    let affected = 0;

    for (let t = 0; t < tupleCount; t++) {
      const candidate: Row = {};
      for (let c = 0; c < cols.length; c++) {
        candidate[cols[c]] = params[t * cols.length + c] ?? null;
      }
      if (autoCol && (candidate[autoCol] === undefined || candidate[autoCol] === null)) {
        const next = (this.seq.get(tableName) ?? 0) + 1;
        this.seq.set(tableName, next);
        candidate[autoCol] = next;
      }

      const existing = rows.find(
        (r) =>
          (pkCols.length > 0 && pkCols.every((k) => r[k] === candidate[k])) ||
          uqSets.some((uq) => uq.every((k) => r[k] === candidate[k])),
      );

      if (existing) {
        if (!dupPart) {
          throw new Error(`Duplicate key in ${tableName}`);
        }
        if (IMMUTABLE_TABLES.has(tableName)) {
          throw new Error(`Immutable table ${tableName} must not use ON DUPLICATE KEY UPDATE`);
        }
        for (const assign of dupPart.split(',')) {
          const [lhs, rhs] = assign.split('=').map((s) => s.trim());
          const valMatch = /^VALUES\((\w+)\)$/i.exec(rhs);
          if (valMatch) {
            existing[lhs] = candidate[valMatch[1]];
          } else if (rhs === lhs) {
            // no-op (id = id)
          } else {
            throw new Error(`Unsupported ON DUPLICATE rhs: ${rhs}`);
          }
        }
        affected++;
      } else {
        rows.push(candidate);
        affected++;
      }
    }
    return { affectedRows: affected };
  }

  private execUpdate(sql: string, params: unknown[]): { affectedRows: number } {
    const m = /^UPDATE (\w+) SET (.+?) WHERE (.+)$/i.exec(sql);
    if (!m) throw new Error(`MemoryDb bad UPDATE: ${sql}`);
    const [, tableName, setPart, wherePart] = m;
    if (IMMUTABLE_TABLES.has(tableName)) {
      throw new Error(`Immutable table ${tableName} cannot be updated`);
    }
    const setCols = setPart.split(',').map((s) => s.split('=')[0].trim());
    const setValues = params.slice(0, setCols.length);
    const whereParams = params.slice(setCols.length);

    let affected = 0;
    for (const row of this.table(tableName)) {
      if (evalWhere(row, wherePart, whereParams).match) {
        setCols.forEach((col, i) => {
          row[col] = setValues[i] ?? null;
        });
        affected++;
      }
    }
    return { affectedRows: affected };
  }

  private execDelete(sql: string, params: unknown[]): { affectedRows: number } {
    const m = /^DELETE FROM (\w+) WHERE (.+)$/i.exec(sql);
    if (!m) throw new Error(`MemoryDb bad DELETE: ${sql}`);
    const [, tableName, wherePart] = m;
    if (IMMUTABLE_TABLES.has(tableName)) {
      throw new Error(`Immutable table ${tableName} cannot be deleted from`);
    }
    const rows = this.table(tableName);
    const keep = rows.filter((r) => !evalWhere(r, wherePart, params).match);
    const affected = rows.length - keep.length;
    this.tables.set(tableName, keep);
    return { affectedRows: affected };
  }
}

function evalWhere(row: Row, expr: string, params: unknown[]): { match: boolean; consumed: number } {
  const clauses = expr.split(/\s+AND\s+/i);
  let idx = 0;
  for (const raw of clauses) {
    const c = raw.trim();
    const eq = /^(\w+)\s*=\s*\?$/.exec(c);
    if (eq) {
      if (row[eq[1]] !== params[idx++]) return { match: false, consumed: idx };
      continue;
    }
    const inM = /^(\w+)\s+IN\s*\(([^)]+)\)$/i.exec(c);
    if (inM) {
      const count = inM[2].split(',').length;
      const vals = params.slice(idx, idx + count);
      idx += count;
      if (!vals.includes(row[inM[1]])) return { match: false, consumed: idx };
      continue;
    }
    throw new Error(`MemoryDb unsupported WHERE clause: ${c}`);
  }
  return { match: true, consumed: idx };
}

function splitTopLevel(expr: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  for (const ch of expr) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function compareOrder(a: Row, b: Row, orderExpr: string): number {
  for (const part of splitTopLevel(orderExpr)) {
    const fieldM = /^FIELD\((\w+),\s*(.+)\)$/i.exec(part);
    if (fieldM) {
      const [, col, listRaw] = fieldM;
      const order = listRaw.split(',').map((s) => s.trim().replace(/^'|'$/g, ''));
      const ai = order.indexOf(String(a[col]));
      const bi = order.indexOf(String(b[col]));
      if (ai !== bi) return ai - bi;
      continue;
    }
    const colM = /^(\w+)(?:\s+(ASC|DESC))?$/i.exec(part);
    if (!colM) throw new Error(`MemoryDb unsupported ORDER BY: ${part}`);
    const [, col, dirRaw] = colM;
    const dir = dirRaw?.toUpperCase() === 'DESC' ? -1 : 1;
    const av = a[col];
    const bv = b[col];
    if (av === bv) continue;
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
  }
  return 0;
}
