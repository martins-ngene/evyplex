import { sql } from '@forge/sql';

/** Thin, testable seam over Forge SQL. All parameters are bound, never interpolated. */
export interface Db {
  query<T = Record<string, unknown>>(statement: string, params?: unknown[]): Promise<T[]>;
  exec(statement: string, params?: unknown[]): Promise<{ affectedRows: number }>;
}

export const forgeDb: Db = {
  async query<T>(statement: string, params: unknown[] = []): Promise<T[]> {
    const res = await sql.prepare<T>(statement).bindParams(...params).execute();
    return res.rows as T[];
  },
  async exec(statement: string, params: unknown[] = []) {
    const res = await sql.prepare<{ affectedRows: number }>(statement).bindParams(...params).execute();
    const rows = res.rows as unknown as { affectedRows?: number };
    return { affectedRows: rows?.affectedRows ?? 0 };
  },
};

/** Builds "(?, ?, ?), (?, ?, ?)" for multi-row inserts. */
export const placeholders = (rows: number, cols: number): string =>
  Array.from({ length: rows }, () => '(' + Array.from({ length: cols }, () => '?').join(', ') + ')').join(', ');

export const inList = (n: number): string => '(' + Array.from({ length: n }, () => '?').join(', ') + ')';

export const toBool = (v: unknown): boolean => v === true || v === 1 || v === '1';

export function parseJson<T>(v: unknown, fallback: T): T {
  if (v === null || v === undefined || v === '') return fallback;
  if (typeof v === 'object') return v as T;
  try {
    return JSON.parse(String(v)) as T;
  } catch {
    return fallback;
  }
}

export const nullable = <T>(v: T | undefined): T | null => (v === undefined ? null : v);
export const opt = <T>(v: T | null | undefined): T | undefined => (v === null || v === undefined ? undefined : v);
