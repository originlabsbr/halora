import test from 'node:test';
import assert from 'node:assert/strict';
import { nextTabIndex } from '../src/js/tabs.js';
import { nextMenuIndex, typeaheadIndex } from '../src/js/menu.js';
import { toastRole, toast, DEFAULT_DURATION, MAX_VISIBLE } from '../src/js/toast.js';
import { initTabs } from '../src/js/tabs.js';
import { initMenus } from '../src/js/menu.js';
import { initTooltips } from '../src/js/tooltip.js';

test('tabs: arrow keys wrap, Home and End jump', () => {
  assert.equal(nextTabIndex('ArrowRight', 0, 3), 1);
  assert.equal(nextTabIndex('ArrowRight', 2, 3), 0);
  assert.equal(nextTabIndex('ArrowLeft', 0, 3), 2);
  assert.equal(nextTabIndex('Home', 2, 3), 0);
  assert.equal(nextTabIndex('End', 0, 3), 2);
  assert.equal(nextTabIndex('a', 0, 3), -1);
  assert.equal(nextTabIndex('ArrowRight', 0, 0), -1);
});

test('tabs: vertical lists use up and down, RTL swaps left and right', () => {
  assert.equal(nextTabIndex('ArrowDown', 0, 3, { vertical: true }), 1);
  assert.equal(nextTabIndex('ArrowUp', 0, 3, { vertical: true }), 2);
  assert.equal(nextTabIndex('ArrowRight', 0, 3, { vertical: true }), -1);
  assert.equal(nextTabIndex('ArrowLeft', 0, 3, { rtl: true }), 1);
});

test('menu: arrows wrap and Home and End jump', () => {
  assert.equal(nextMenuIndex('ArrowDown', 2, 3), 0);
  assert.equal(nextMenuIndex('ArrowUp', 0, 3), 2);
  assert.equal(nextMenuIndex('Home', 1, 3), 0);
  assert.equal(nextMenuIndex('End', 1, 3), 2);
  assert.equal(nextMenuIndex('x', 1, 3), -1);
});

test('menu: type-ahead finds the next label and wraps', () => {
  const labels = ['Profile', 'Settings', 'Sign out', 'Support'];
  assert.equal(typeaheadIndex(labels, 's', -1), 1);
  assert.equal(typeaheadIndex(labels, 's', 1), 2);
  assert.equal(typeaheadIndex(labels, 's', 3), 1);
  assert.equal(typeaheadIndex(labels, 'su', 0), 3);
  assert.equal(typeaheadIndex(labels, 'z', 0), -1);
  assert.equal(typeaheadIndex(labels, '', 0), -1);
});

test('toast: danger interrupts, the rest are polite', () => {
  assert.equal(toastRole('danger'), 'alert');
  for (const tone of ['info', 'success', 'warning']) assert.equal(toastRole(tone), 'status');
  assert.ok(DEFAULT_DURATION >= 4000);
  assert.ok(MAX_VISIBLE >= 3);
});

test('behaviors are safe to call without a DOM', () => {
  assert.equal(typeof initTabs(), 'function');
  assert.equal(typeof initMenus(), 'function');
  assert.equal(typeof initTooltips(), 'function');
  assert.deepEqual(Object.keys(toast()).sort(), ['dismiss', 'el']);
});
