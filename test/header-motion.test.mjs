import test from 'node:test';
import assert from 'node:assert/strict';
import { isScrolled } from '../src/js/header.js';
import { motionAllowed, setMotion, getMotion } from '../src/js/motion.js';
import { install } from './helpers/fake-dom.mjs';

test('header scrolled state', () => {
  assert.equal(isScrolled(0), false);
  assert.equal(isScrolled(24), false);
  assert.equal(isScrolled(25), true);
});

test('pause switch toggles data-motion and blocks motion', () => {
  const { html } = install();
  assert.equal(motionAllowed(html), true);
  setMotion('off', { root: html });
  assert.equal(getMotion(html), 'off');
  assert.equal(motionAllowed(html), false);
  setMotion('on', { root: html });
  assert.equal(motionAllowed(html), true);
});

test('reduced motion blocks motion', () => {
  const { html } = install({ reduced: true });
  assert.equal(motionAllowed(html), false);
});

test('header menu: exported, shown below the nav breakpoint, labelled, and closable', async () => {
  const { readFile } = await import('node:fs/promises');
  const mod = await import('../src/js/header.js');
  assert.equal(typeof mod.initHeaderMenu, 'function');
  assert.equal(mod.MENU_BREAKPOINT, 900);
  const css = await readFile(new URL('../src/css/components/header.css', import.meta.url), 'utf8');
  assert.match(css, /@media \(min-width: 900px\) \{\s*\.ha-header__nav/);
  assert.match(css, /@media \(min-width: 900px\) \{\s*\.ha-header__menu-button,\s*\.ha-header__panel \{\s*display: none !important;/);
  assert.match(css, /\.ha-header__panel-links a \{[^}]*min-height: 48px/);
  const js = await readFile(new URL('../src/js/header.js', import.meta.url), 'utf8');
  for (const needle of ["e.key === 'Escape'", 'aria-expanded', 'panel.hidden', 'MENU_BREAKPOINT']) assert.ok(js.includes(needle), needle);
});

test('anchors: sections cancel their own top padding so the heading lands under the header', async () => {
  const { readFile } = await import('node:fs/promises');
  const blocks = await readFile(new URL('../src/css/components/blocks.css', import.meta.url), 'utf8');
  const base = await readFile(new URL('../src/css/base.css', import.meta.url), 'utf8');
  assert.match(blocks, /\.ha-section\[id\] \{\s*scroll-margin-top: calc\(-1 \* var\(--ha-section\)\);/);
  assert.match(blocks, /\.ha-anchor \{\s*scroll-margin-top: calc\(-1 \* var\(--ha-anchor-pad\)\);/);
  assert.match(base, /scroll-padding-top: 84px;/);
  assert.match(base, /scroll-padding-top: 92px;/);
});

test('the close icon is centered in the menu button like the open icon', async () => {
  const { readFileSync } = await import('node:fs'); const header = readFileSync(new URL('../src/css/components/header.css', import.meta.url), 'utf8');
  assert.match(header, /\[aria-expanded='true'\] \.ha-header__menu-close \{\s*display: grid;/);
});
