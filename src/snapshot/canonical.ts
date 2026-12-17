import { createHash } from 'node:crypto';

/**
 * Canonical JSON (docs/snapshot-spec.md):
 * - object keys sorted (UTF-16 code unit order, as JS sort)
 * - Date values -> ISO-8601 UTC
 * - strings that parse as timestamps with an offset are normalised to ISO-8601 UTC
 * - undefined properties dropped; undefined in arrays -> null
 * - non-finite numbers rejected (they have no JSON form)
 * - no whitespace
 */
const TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,9})?)?(Z|[+-]\d{2}:?\d{2})$/;

export function normaliseTimestamp(value: string): string {
  if (!TIMESTAMP_RE.test(value)) return value;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toISOString();
}

function canon(value: unknown, path: string): string {
  if (value === null) return 'null';
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) throw new TypeError(`Invalid Date at ${path}`);
    return JSON.stringify(value.toISOString());
  }
  switch (typeof value) {
    case 'string':
      return JSON.stringify(normaliseTimestamp(value));
    case 'boolean':
      return value ? 'true' : 'false';
    case 'number':
      if (!Number.isFinite(value)) throw new TypeError(`Non-finite number at ${path}`);
      return JSON.stringify(value);
    case 'bigint':
      return JSON.stringify(value.toString());
    case 'object': {
      if (Array.isArray(value)) {
        return '[' + value.map((v, i) => (v === undefined ? 'null' : canon(v, `${path}[${i}]`))).join(',') + ']';
      }
      const obj = value as Record<string, unknown>;
      const keys = Object.keys(obj)
        .filter((k) => obj[k] !== undefined && typeof obj[k] !== 'function')
        .sort();
      return '{' + keys.map((k) => JSON.stringify(k) + ':' + canon(obj[k], `${path}.${k}`)).join(',') + '}';
    }
    default:
      throw new TypeError(`Unsupported value of type ${typeof value} at ${path}`);
  }
}

export function canonicalize(data: unknown): string {
  return canon(data, '$');
}

export function sha256Hex(input: string | Buffer): string {
  return createHash('sha256').update(input).digest('hex');
}

/** Incremental hash over chunks; equals sha256Hex(chunks.join('')). */
export function sha256OfChunks(chunks: Iterable<string>): string {
  const h = createHash('sha256');
  for (const c of chunks) h.update(c, 'utf8');
  return h.digest('hex');
}

/**
 * Split a string into chunks of at most maxBytes UTF-8 bytes without
 * breaking a code point. Joining the chunks gives the original string.
 */
export function chunkUtf8(input: string, maxBytes: number): string[] {
  if (maxBytes < 4) throw new RangeError('maxBytes must be >= 4');
  const chunks: string[] = [];
  let current = '';
  let currentBytes = 0;
  for (const ch of input) {
    const b = Buffer.byteLength(ch, 'utf8');
    if (currentBytes + b > maxBytes) {
      chunks.push(current);
      current = '';
      currentBytes = 0;
    }
    current += ch;
    currentBytes += b;
  }
  if (current.length || chunks.length === 0) chunks.push(current);
  return chunks;
}
