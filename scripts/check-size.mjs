// Reports gzip sizes and enforces the budget: full CSS < 30 kB, full JS < 12 kB (gzip).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const gz = (f) => gzipSync(readFileSync(f), { level: 9 }).length;
const kb = (n) => `${(n / 1024).toFixed(2)} kB`;
const budget = { 'dist/halora.min.css': 30 * 1024, 'dist/bundles/halora.ocean.min.css': 30 * 1024, 'dist/bundles/halora.forest.min.css': 30 * 1024, 'dist/bundles/halora.mono.min.css': 30 * 1024, 'dist/halora.iife.js': 12 * 1024 };
let failed = false;
const rows = [];
const walk = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk('dist').filter((p) => /\.(css|js)$/.test(p) && !p.endsWith('.d.ts'))) rows.push([f, statSync(f).size, gz(f)]);
for (const [f, raw, g] of rows) {
  const limit = budget[f];
  const flag = limit ? (g > limit ? ' OVER BUDGET' : ` (budget ${kb(limit)})`) : '';
  if (limit && g > limit) failed = true;
  console.log(`${f.padEnd(44)} raw ${kb(raw).padStart(10)}  gzip ${kb(g).padStart(9)}${flag}`);
}
// All ESM modules together
const esm = rows.filter(([f]) => f.startsWith('dist/js/')).reduce((s, [, , g]) => s + g, 0);
console.log(`${'dist/js/* (all modules, separate gzip)'.padEnd(44)} gzip ${kb(esm).padStart(9)}`);
if (failed) { console.error('size budget exceeded'); process.exit(1); }
