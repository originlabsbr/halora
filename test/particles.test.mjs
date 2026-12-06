import test from 'node:test';
import assert from 'node:assert/strict';
import { particleCount, MAX_PARTICLES, MIN_PARTICLES, MIN_Z, PALETTES, createField, advance, depthFade, resizeField } from '../src/js/particles.js';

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
  const field = createField(20, PALETTES.origin.dark, rand);
  for (let i = 0; i < 5000; i += 1) advance(field, 1, PALETTES.origin.dark, rand);
  assert.ok(field.every((p) => p.z > MIN_Z && p.z <= 1));
});

test('depth fade is invisible at both ends', () => {
  assert.equal(depthFade(1), 0);
  assert.equal(depthFade(MIN_Z), 0);
  assert.equal(depthFade(0.5), 1);
});

test('resizeField grows and shrinks', () => {
  const f = createField(5, PALETTES.origin.light);
  assert.equal(resizeField(f, 9, PALETTES.origin.light).length, 9);
  assert.equal(resizeField(f, 3, PALETTES.origin.light).length, 3);
});

test('palettes stay subtle in every brand and theme', () => {
  for (const brand of Object.values(PALETTES)) {
    assert.ok(brand.dark.maxAlpha <= 0.75);
    assert.ok(brand.light.maxAlpha <= 0.5);
  }
});
