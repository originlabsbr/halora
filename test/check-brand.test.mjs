import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brandCss, brandTemplate } from '../scripts/lib.mjs';
import { brands } from '../tokens/index.mjs';

const cli = new URL('../bin/halora-check-brand.mjs', import.meta.url).pathname;
const run = (file) => spawnSync(process.execPath, [cli, file], { encoding: 'utf8' });
const tmp = mkdtempSync(join(tmpdir(), 'halora-brand-'));

test('every shipped brand passes the brand checker', () => {
  for (const brand of Object.values(brands)) {
    const file = join(tmp, `${brand.id}.css`);
    writeFileSync(file, brandCss(brand));
    const r = run(file);
    assert.equal(r.status, 0, `${brand.id}\n${r.stdout}`);
  }
});

test('the copyable template passes as is', () => {
  const file = join(tmp, 'acme.css');
  writeFileSync(file, brandTemplate('acme'));
  assert.equal(run(file).status, 0);
});

test('a brand with a low contrast fill fails with a readable message', () => {
  const css = brandTemplate('acme').replace(/--ha-on-accent: #ffffff;/g, '--ha-on-accent: #f1d9cf;');
  const file = join(tmp, 'bad.css');
  writeFileSync(file, css);
  const r = run(file);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /FAIL .*text on-accent on accent-fill/);
});

test('a brand that leaves tokens out is reported', () => {
  const file = join(tmp, 'partial.css');
  writeFileSync(file, `@layer ha-tokens { [data-brand='p'] { --ha-canvas: #ffffff; } [data-brand='p'][data-theme='dark'] { --ha-canvas: #000000; } }`);
  const r = run(file);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /not defined in the light block/);
});

test('the template mentions every color token', () => {
  const t = readFileSync(join(tmp, 'acme.css'), 'utf8');
  for (const name of Object.keys(brands.halora.themes.light)) assert.ok(t.includes(`--ha-${name}:`), name);
});
