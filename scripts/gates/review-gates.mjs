#!/usr/bin/env node
/**
 * Automated AGENTS.md Review Gates:
 * 1. TWG called only via asUser() (never asApp)
 * 2. Snapshot repo/service has zero UPDATE or DELETE SQL
 * 3. App source never claims "compliant" or "certified" (allows explicit "not certified" / "does not certify" disclaimers and comments)
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const issues = [];

function walk(dir, onFile) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === 'build') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, onFile);
    else onFile(p);
  }
}

walk('src', (file) => {
  if (!file.endsWith('.ts') || file.endsWith('.test.ts')) return;
  const text = readFileSync(file, 'utf8');

  // Gate: never call requestTeamworkGraph off asApp()
  if (/asApp\s*\(\s*\)[\s\S]{0,80}requestTeamworkGraph/.test(text)) {
    issues.push(`${file}: requestTeamworkGraph must never be called via asApp()`);
  }

  // Gate: snapshot files never issue UPDATE or DELETE
  if (file.startsWith('src/snapshot/')) {
    if (/\b(UPDATE|DELETE\s+FROM)\b/.test(text)) {
      issues.push(`${file}: snapshot code must be strictly insert-only`);
    }
  }

  // Gate: check string literals for prohibited "compliant" / "certified" claims
  // Strip single-line and block comments first
  const codeOnly = text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '');
  const matches = codeOnly.match(/\b(compliant|certified)\b/gi) ?? [];
  if (matches.length > 0) {
    // Allow only inside explicit negative phrases ("never claim ... compliant or certified", "not compliant", "not certified")
    for (const line of codeOnly.split('\n')) {
      if (/\b(compliant|certified)\b/i.test(line) && !/\b(never|not|no|does not)\b/i.test(line)) {
        issues.push(`${file}: prohibited compliance/certification claim in line: ${line.trim()}`);
      }
    }
  }
});

if (issues.length > 0) {
  console.error('Review gate failures:\n' + issues.map((i) => `  - ${i}`).join('\n'));
  process.exit(1);
}

console.log('OK: TWG asUser-only, snapshot insert-only, and non-certification wording gates passed.');
