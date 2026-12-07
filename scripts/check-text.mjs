// Fails when any tracked text file contains an em dash or AI attribution.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const files = execSync('git ls-files --cached --others --exclude-standard', { encoding: 'utf8' }).split('\n').filter(Boolean);
const binary = /\.(png|ico|woff2?|jpg|jpeg|gif|tgz|webp)$/i;
const bad = [];
for (const f of files) {
  if (binary.test(f) || f === 'package-lock.json' || f.startsWith('cdn-archive/')) continue;
  let text;
  try { text = readFileSync(f, 'utf8'); } catch { continue; }
  if (text.includes('\u2014')) bad.push(`${f}: em dash`);
  if (/co-authored-by/i.test(text) && f !== 'scripts/check-text.mjs' && f !== 'CONTRIBUTING.md') bad.push(`${f}: attribution text`);
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`text check ok (${files.length} files)`);
