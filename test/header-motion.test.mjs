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
