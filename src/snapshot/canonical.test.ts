import { describe, expect, it } from 'vitest';
import { canonicalize, chunkUtf8, sha256Hex, sha256OfChunks } from './canonical';

describe('canonicalize', () => {
  it('sorts keys at every depth', () => {
    expect(canonicalize({ b: 1, a: { d: 2, c: [{ z: 1, y: 2 }] } })).toBe('{"a":{"c":[{"y":2,"z":1}],"d":2},"b":1}');
  });

  it('gives the same output and hash for the same data in a different key order', () => {
    const a = { release: '2.4', chains: [{ key: 'PAY-1', links: { pr: 'ok', build: 'ok' } }], frozenBy: 'u1' };
    const b = { frozenBy: 'u1', chains: [{ links: { build: 'ok', pr: 'ok' }, key: 'PAY-1' }], release: '2.4' };
    expect(canonicalize(a)).toBe(canonicalize(b));
    expect(sha256Hex(canonicalize(a))).toBe(sha256Hex(canonicalize(b)));
  });

  it('gives a different hash for any change', () => {
    const base = { chains: [{ key: 'PAY-1', status: 'ok' }] };
    const changed = { chains: [{ key: 'PAY-1', status: 'missing' }] };
    expect(sha256Hex(canonicalize(base))).not.toBe(sha256Hex(canonicalize(changed)));
  });

  it('keeps array order significant', () => {
    expect(canonicalize([1, 2])).not.toBe(canonicalize([2, 1]));
  });

  it('normalises timestamps to ISO-8601 UTC', () => {
    expect(canonicalize({ t: new Date('2026-12-01T10:00:00Z') })).toBe('{"t":"2026-12-01T10:00:00.000Z"}');
    expect(canonicalize({ t: '2026-12-01T11:00:00+01:00' })).toBe('{"t":"2026-12-01T10:00:00.000Z"}');
    expect(canonicalize({ t: '2026-12-01' })).toBe('{"t":"2026-12-01"}');
    expect(canonicalize({ t: 'not a date' })).toBe('{"t":"not a date"}');
  });

  it('drops undefined properties and maps undefined array items to null', () => {
    expect(canonicalize({ a: undefined, b: [undefined, 1] })).toBe('{"b":[null,1]}');
  });

  it('rejects non-finite numbers', () => {
    expect(() => canonicalize({ n: NaN })).toThrow(/Non-finite/);
    expect(() => canonicalize({ n: Infinity })).toThrow(/Non-finite/);
  });

  it('escapes strings safely', () => {
    expect(canonicalize({ s: 'a"b\n' })).toBe('{"s":"a\\"b\\n"}');
  });
});

describe('sha256', () => {
  it('matches a known vector', () => {
    expect(sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('hashing chunks equals hashing the whole stream', () => {
    const json = canonicalize({ x: 'é'.repeat(1000), y: Array.from({ length: 200 }, (_, i) => i) });
    const chunks = chunkUtf8(json, 97);
    expect(chunks.join('')).toBe(json);
    expect(sha256OfChunks(chunks)).toBe(sha256Hex(json));
  });
});

describe('chunkUtf8', () => {
  it('never exceeds maxBytes and never splits a code point', () => {
    const s = 'a😀é'.repeat(500);
    for (const c of chunkUtf8(s, 10)) {
      expect(Buffer.byteLength(c, 'utf8')).toBeLessThanOrEqual(10);
    }
    expect(chunkUtf8(s, 10).join('')).toBe(s);
  });

  it('returns one empty chunk for empty input', () => {
    expect(chunkUtf8('', 10)).toEqual(['']);
  });
});
