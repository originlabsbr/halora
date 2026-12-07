#!/usr/bin/env node
// Checks a brand CSS file against Halora's contrast rules.
// Usage: halora-check-brand path/to/brand.css [--brand halora]
// The file defines --ha-* custom properties inside a light block and a [data-theme="dark"] block.
// Tokens you do not define fall back to the Halora defaults, so a small brand file is enough.
import { readFileSync } from 'node:fs';
import { brands, colorNames } from '../tokens/index.mjs';
import { checkTheme } from '../tokens/pairs.mjs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const baseId = args.includes('--brand') ? args[args.indexOf('--brand') + 1] : 'halora';
if (!file) {
  console.error('Usage: halora-check-brand <brand.css> [--brand halora|ocean|forest|mono]');
  process.exit(2);
}
const base = brands[baseId];
if (!base) {
  console.error(`Unknown base brand "${baseId}".`);
  process.exit(2);
}

const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const themes = { light: { ...base.themes.light }, dark: { ...base.themes.dark } };
const defined = { light: new Set(), dark: new Set() };
// Walk top-level and nested blocks. A block whose selector mentions data-theme="dark" (or sits in a prefers-color-scheme: dark
// media query) is dark; everything else is light.
const blockRe = /([^{}]+)\{([^{}]*)\}/g;
let m;
const darkMedia = []; // [start, end] ranges of dark media queries
for (const mm of css.matchAll(/@media[^{]*prefers-color-scheme:\s*dark[^{]*\{/g)) {
  let depth = 1;
  let i = mm.index + mm[0].length;
  while (i < css.length && depth > 0) depth += css[i] === '{' ? 1 : css[i] === '}' ? -1 : 0, i += 1;
  darkMedia.push([mm.index, i]);
}
while ((m = blockRe.exec(css))) {
  const selector = m[1].trim();
  const inDarkMedia = darkMedia.some(([start, end]) => m.index > start && m.index < end);
  const mode = /data-theme=["']?dark/.test(selector) || (inDarkMedia && !/data-theme=["']?light/.test(selector)) ? 'dark' : 'light';
  for (const d of m[2].matchAll(/--ha-([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    themes[mode][d[1]] = d[2].trim();
    defined[mode].add(d[1]);
  }
}

let failed = 0;
for (const [mode, theme] of Object.entries(themes)) {
  console.log(`\n${mode} theme`);
  const missing = colorNames.filter((n) => !defined[mode].has(n));
  if (missing.length && defined[mode].size) {
    failed += 1;
    console.log(`  FAIL ${missing.length} token(s) not defined in the ${mode} block: ${missing.join(', ')}`);
  }
  for (const r of checkTheme(theme)) {
    if (!r.ok) failed += 1;
    console.log(`  ${r.ok ? 'ok  ' : 'FAIL'} ${r.ratio.toFixed(2).padStart(6)}:1  (needs ${r.min})  ${r.name}`);
  }
}
console.log(failed ? `\n${failed} check(s) failed.` : '\nAll contrast checks passed.');
process.exit(failed ? 1 : 0);
