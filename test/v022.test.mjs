import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (f) => readFile(new URL(`../src/css/components/${f}`, import.meta.url), 'utf8');
const header = await read('header.css');
const media = await read('media.css');
const blocks = await read('blocks.css');
const lights = await read('lights.css');
const marketing = await read('marketing.css');

test('header actions: gap is at least 8px at every width and never reduced', () => {
  const gaps = [...header.matchAll(/\.ha-header__actions\s*\{([^}]*)\}/g)].flatMap(([, body]) => [...body.matchAll(/gap:\s*(\d+)px/g)].map((m) => Number(m[1])));
  assert.ok(gaps.length >= 1, 'a gap is declared');
  for (const g of gaps) assert.ok(g >= 8, `gap ${g}px is below 8px`);
});

test('header actions: narrow screens compact the segmented control instead', () => {
  assert.match(header, /max-width: 420px\)[\s\S]*\.ha-header__actions \.ha-segmented__item\s*\{[^}]*padding-inline/);
  assert.match(header, /\.ha-header__actions \.ha-segmented__item\s*\{\s*min-width:\s*44px;\s*min-height:\s*44px/);
  assert.match(header, /\.ha-header--compact-brand \.ha-brand__name/);
});

test('media: bare variant has no plate, ring, padding, or clipping', () => {
  const m = media.match(/\.ha-media--bare\s*\{([^}]*)\}/);
  assert.ok(m, 'rule exists');
  for (const re of [/padding:\s*0/, /border-radius:\s*0/, /background:\s*none/, /box-shadow:\s*none/, /overflow:\s*visible/]) assert.match(m[1], re);
  assert.match(media, /\.ha-media--bare::after\s*\{\s*content:\s*none/);
  assert.match(media, /\.ha-media--bare > :where\(img[^}]*object-fit:\s*contain/);
});

test('meta: nowrap items never wrap and short/long labels swap below 480px', () => {
  assert.match(blocks, /\.ha-meta--nowrap \.ha-meta__item\s*\{[^}]*white-space:\s*nowrap/);
  assert.match(blocks, /\.ha-meta__short\s*\{\s*display:\s*none/);
  assert.match(blocks, /max-width: 479\.98px\)\s*\{\s*\.ha-meta__long\s*\{\s*display:\s*none[\s\S]*\.ha-meta__short\s*\{\s*display:\s*inline/);
});

test('lights and halos: every radial gradient fades monotonically to transparent', () => {
  for (const src of [lights, marketing]) {
    const grads = src.match(/radial-gradient\([\s\S]*?transparent 100%\s*\)/g) || [];
    assert.ok(grads.length >= 1);
    for (const g of grads) {
      const alphas = [...g.matchAll(/ ([\d.]+)%, transparent\)/g)].map((m) => Number(m[1]));
      assert.ok(alphas.length >= 8, 'eased multi-stop fade');
      for (let k = 1; k < alphas.length; k++) assert.ok(alphas[k] <= alphas[k - 1], 'alpha never rises');
      assert.ok(alphas.at(-1) <= 4, 'nearly transparent before the last stop');
    }
  }
});

test('cta halo: no closest-side gradient centered on an edge (it would have no height)', () => {
  assert.doesNotMatch(marketing, /closest-side at 50% 0%/);
});

test('header pill: concentric insets, 44px actions in a 60px pill with 8px right padding', async () => {
  const { readFile } = await import('node:fs/promises');
  const header = await readFile(new URL('../src/css/components/header.css', import.meta.url), 'utf8');
  const tokens = await readFile(new URL('../tokens/index.mjs', import.meta.url), 'utf8');
  assert.match(tokens, /'header-pill-height': '60px'/);
  assert.match(header, /\.ha-header__actions > \.ha-icon-button,[\s\S]*?height: 44px;/);
  for (const m of header.matchAll(/\.ha-header\.is-scrolled \.ha-header__bar \{[^}]*?padding: 0 (\d+)px 0 \d+px;/g)) assert.equal(m[1], '8', 'right inset equals (60 - 44) / 2');
});
