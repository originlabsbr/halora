import test from 'node:test';
import assert from 'node:assert/strict';
import { particleCount, MAX_PARTICLES, MIN_PARTICLES, MIN_Z, PALETTES, createField, advance, depthFade, resizeField, parseRgb, paletteFromTokens } from '../src/js/particles.js';

test('particle count scales with area and stays clamped', () => {
  const phone = particleCount(390, 844);
  const desktop = particleCount(1440, 900);
  assert.ok(phone < desktop);
  assert.ok(phone >= MIN_PARTICLES);
  assert.equal(particleCount(7680, 4320), MAX_PARTICLES);
  assert.equal(particleCount(0, 0), 0);
});

test('particles are recycled before reaching the viewer', () => {
  let n = 0;
  const rand = () => (n++ % 10) / 10;
  const field = createField(20, PALETTES.halora.dark, rand);
  for (let i = 0; i < 5000; i += 1) advance(field, 1, PALETTES.halora.dark, rand);
  assert.ok(field.every((p) => p.z > MIN_Z && p.z <= 1));
});

test('depth fade is invisible at both ends', () => {
  assert.equal(depthFade(1), 0);
  assert.equal(depthFade(MIN_Z), 0);
  assert.equal(depthFade(0.5), 1);
});

test('resizeField grows and shrinks', () => {
  const f = createField(5, PALETTES.halora.light);
  assert.equal(resizeField(f, 9, PALETTES.halora.light).length, 9);
  assert.equal(resizeField(f, 3, PALETTES.halora.light).length, 3);
});

test('palettes stay subtle in every brand and theme', () => {
  for (const brand of Object.values(PALETTES)) {
    assert.ok(brand.dark.maxAlpha <= 0.75);
    assert.ok(brand.light.maxAlpha <= 0.5);
  }
});

test('parseRgb reads hex and rgb()', () => {
  assert.deepEqual(parseRgb('#c2410c'), [194, 65, 12]);
  assert.deepEqual(parseRgb('#fff'), [255, 255, 255]);
  assert.deepEqual(parseRgb('rgb(10, 20, 30)'), [10, 20, 30]);
  assert.equal(parseRgb('not a color'), null);
});

test('paletteFromTokens builds tones from the active brand tokens', () => {
  const vars = { '--ha-muted': '#334155', '--ha-accent-fill': '#1d4ed8', '--ha-accent-light': '#60a5fa', '--ha-glow': '#06b6d4' };
  const light = paletteFromTokens((n) => vars[n], 'light');
  assert.deepEqual(light.tones[1], [29, 78, 216]);
  const dark = paletteFromTokens((n) => vars[n], 'dark');
  assert.deepEqual(dark.tones[1], [96, 165, 250]);
  assert.equal(paletteFromTokens(() => '', 'dark'), null);
});

test('particles: an address bar showing or hiding does not count as a resize', async () => {
  const { isToolbarResize } = await import('../src/js/particles.js');
  assert.equal(isToolbarResize({ width: 390, height: 664 }, { width: 390, height: 756 }), true);
  assert.equal(isToolbarResize({ width: 390, height: 756 }, { width: 390, height: 664 }), true);
  assert.equal(isToolbarResize({ width: 390, height: 844 }, { width: 844, height: 390 }), false, 'rotation is a real resize');
  assert.equal(isToolbarResize({ width: 1440, height: 900 }, { width: 1440, height: 400 }), false, 'a large height change is a real resize');
});

test('particles: scroll parallax is gentle and never moves the far plane', async () => {
  const { scrollShift, SCROLL_PARALLAX } = await import('../src/js/particles.js');
  assert.ok(SCROLL_PARALLAX <= 0.06);
  assert.equal(scrollShift(1000, 1), 0);
  assert.ok(scrollShift(1000, 0.12) <= 1000 * SCROLL_PARALLAX);
});
