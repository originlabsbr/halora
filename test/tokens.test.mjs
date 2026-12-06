import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { brands, colorNames, flattenStructure } from '../tokens/index.mjs';
import { contrast, over, parseColor } from '../tokens/color.mjs';

const TEXT = 4.5;
const LARGE = 3;

// Every text/background pair the components use. bg names are tokens; translucent ones are composited on the canvas.
const TEXT_PAIRS = [
  ['text', 'canvas'], ['text', 'surface'], ['text', 'surface-2'], ['text', 'glass'], ['text', 'raised'], ['text', 'raised-hover'], ['text', 'header-glass'],
  ['text-strong', 'canvas'], ['text-strong', 'surface'], ['text-strong', 'glass'],
  ['muted', 'canvas'], ['muted', 'surface'], ['muted', 'surface-2'], ['muted', 'glass'], ['muted', 'raised'], ['muted', 'header-glass'], ['muted', 'code-bg'],
  ['faint', 'canvas'], ['faint', 'surface'], ['faint', 'surface-2'], ['faint', 'glass'],
  ['accent-text', 'canvas'], ['accent-text', 'surface'], ['accent-text', 'surface-2'], ['accent-text', 'glass'], ['accent-text', 'raised'],
  ['on-accent', 'accent-fill'], ['on-accent', 'accent-fill-hover'],
  ['danger', 'canvas'], ['danger', 'surface'], ['success', 'canvas'], ['success', 'surface'],
  ['code-text', 'code-bg'], ['code-comment', 'code-bg'], ['code-keyword', 'code-bg'], ['code-string', 'code-bg'],
  ['code-function', 'code-bg'], ['code-number', 'code-bg'], ['code-constant', 'code-bg'], ['code-punct', 'code-bg'],
];
const LARGE_PAIRS = [['hl-from', 'canvas'], ['hl-to', 'canvas'], ['accent-text', 'canvas']];
const UI_PAIRS = [['focus-ring', 'canvas'], ['focus-ring', 'surface'], ['focus-ring', 'surface-2']];

const resolve = (theme, name, canvas) => over(parseColor(theme[name]), canvas);

for (const brand of Object.values(brands)) {
  for (const [mode, theme] of Object.entries(brand.themes)) {
    const canvas = parseColor(theme.canvas);
    const bgOf = (name) => over(parseColor(theme[name]), canvas);
    const check = (pairs, min, kind) => {
      for (const [fg, bg] of pairs) {
        test(`${brand.id} ${mode}: ${kind} ${fg} on ${bg} >= ${min}`, () => {
          const back = bgOf(bg);
          const ratio = contrast(parseColor(theme[fg]), back);
          assert.ok(ratio >= min, `${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
        });
      }
    };
    check(TEXT_PAIRS, TEXT, 'text');
    check(LARGE_PAIRS, LARGE, 'large text');
    check(UI_PAIRS, LARGE, 'ui');
  }
}

test('both themes of every brand define the same tokens', () => {
  for (const brand of Object.values(brands)) {
    assert.deepEqual(Object.keys(brand.themes.light).sort(), Object.keys(brand.themes.dark).sort(), brand.id);
    assert.deepEqual(Object.keys(brand.themes.light).sort(), [...colorNames].sort(), brand.id);
  }
});

test('spec token list is complete', () => {
  const needed = ['canvas', 'surface', 'surface-2', 'raised', 'sunken', 'border', 'border-strong', 'text', 'muted', 'faint', 'accent', 'accent-hover', 'accent-light', 'accent-fill', 'accent-fill-hover', 'on-accent', 'accent-text', 'ember', 'glow', 'teal', 'danger', 'success', 'focus-ring'];
  for (const n of needed) assert.ok(colorNames.includes(n), n);
  const flat = Object.keys(flattenStructure());
  for (const n of ['text-display', 'text-h1', 'text-h2', 'text-h3', 'text-lede', 'text-body', 'text-small', 'text-caption', 'radius-sm', 'radius-md', 'radius-lg', 'radius-card', 'radius-pill', 'ease', 'spring', 'dur-fast', 'z-header', 'bp-sm', 'container']) assert.ok(flat.includes(n), n);
});

test('v2 contract values', () => {
  const o = brands.origin.themes;
  assert.equal(o.dark['accent-fill'], '#c2410c');
  assert.equal(o.light['accent-fill-hover'], '#9a3412');
  assert.equal(o.dark['on-accent'], '#ffffff');
  assert.ok(contrast(parseColor('#ffffff'), parseColor('#c2410c')) > 5.1);
  assert.equal(o.light['accent-text'], '#c2410c');
  assert.equal(o.dark['accent-text'], '#ff8c42');
  assert.equal(o.dark.canvas, '#0a0a0a');
  assert.equal(brands.gabarito.themes.dark.canvas, '#060608');
  assert.equal(brands.gabarito.themes.dark['accent-fill'], '#a8e05f');
  assert.equal(brands.gabarito.themes.dark['on-accent'], '#101508');
});

test('every var(--ha-*) used by the CSS is defined', () => {
  const defined = new Set([...Object.keys(flattenStructure()), ...colorNames, 'font-sans', 'font-mono', 'font-display']);
  const local = new Set(['cor', 'i', 'glow-w', 'glow-h', 'card-min', 'card-rows']); // set by consumers
  const dir = new URL('../src/css/', import.meta.url);
  const files = ['base.css', ...readdirSync(new URL('components/', dir)).map((f) => `components/${f}`)];
  for (const f of files) {
    const css = readFileSync(new URL(f, dir), 'utf8');
    for (const m of css.matchAll(/var\(--ha-([a-z0-9-]+)/g)) assert.ok(defined.has(m[1]) || local.has(m[1]), `${f} uses undefined --ha-${m[1]}`);
  }
});
