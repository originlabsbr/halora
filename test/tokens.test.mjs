import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { brands, colorNames, flattenStructure } from '../tokens/index.mjs';
import { contrast, parseColor } from '../tokens/color.mjs';
import { checkTheme } from '../tokens/pairs.mjs';

for (const brand of Object.values(brands)) {
  for (const [mode, theme] of Object.entries(brand.themes)) {
    for (const r of checkTheme(theme)) {
      test(`${brand.id} ${mode}: ${r.name} >= ${r.min}`, () => {
        assert.ok(r.ok, `${r.name} is ${r.ratio.toFixed(2)}:1, needs ${r.min}:1`);
      });
    }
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
  const o = brands.halora.themes;
  assert.equal(o.dark['accent-fill'], '#c2410c');
  assert.equal(o.light['accent-fill-hover'], '#9a3412');
  assert.equal(o.dark['on-accent'], '#ffffff');
  assert.ok(contrast(parseColor('#ffffff'), parseColor('#c2410c')) > 5.1);
  assert.equal(o.light['accent-text'], '#a8360a'); // 0.3: darker so orange text also passes AA over the glow peak
  assert.equal(o.dark['accent-text'], '#ff8c42');
  assert.equal(o.dark.canvas, '#0a0a0a');
  // the forest example proves that a dark on-accent works
  assert.equal(brands.forest.themes.dark['on-accent'], '#0f1a05');
  assert.ok(contrast(parseColor(brands.forest.themes.dark['on-accent']), parseColor(brands.forest.themes.dark['accent-fill'])) > 7);
});

test('every var(--ha-*) used by the CSS is defined', () => {
  const defined = new Set([...Object.keys(flattenStructure()), ...colorNames, 'font-sans', 'font-mono', 'font-display']);
  const local = new Set(['cor', 'i', 'glow-w', 'glow-h', 'card-min', 'card-rows', 'media-bg', 'media-pad', 'media-cell', 'card-max', 'cols', 'gap', 'stack-gap', 'ratio', 'min', 'value', 'progress', 'avatar-size', 'media-size', 'tt-delay']); // set by consumers
  const dir = new URL('../src/css/', import.meta.url);
  const files = ['base.css', ...readdirSync(new URL('components/', dir)).map((f) => `components/${f}`)];
  for (const f of files) {
    const css = readFileSync(new URL(f, dir), 'utf8');
    for (const m of css.matchAll(/var\(--ha-([a-z0-9-]+)/g)) assert.ok(defined.has(m[1]) || local.has(m[1]), `${f} uses undefined --ha-${m[1]}`);
  }
});

test('media frame padding never uses a percentage (it would resolve against the parent width)', () => {
  const css = readFileSync(new URL('../src/css/components/media.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /--_pad:\s*\d+%/);
});
