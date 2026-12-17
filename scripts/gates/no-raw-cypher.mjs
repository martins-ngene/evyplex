#!/usr/bin/env node
// Review gate (AGENTS.md): no raw Cypher anywhere in app source.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src', 'static'];
const offenders = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'build' || name === 'dist') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(name) && !/\.test\./.test(name)) {
      if (readFileSync(p, 'utf8').includes('cypherQuery')) offenders.push(p);
    }
  }
};
for (const r of roots) {
  try { walk(r); } catch { /* folder may not exist */ }
}
if (offenders.length) {
  console.error('Raw Cypher found in:\n' + offenders.join('\n'));
  process.exit(1);
}
console.log('OK: no raw Cypher.');
