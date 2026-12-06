import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { resolveTheme, themeInitScript, themeLabel, readStoredTheme, initTheme, getTheme } from '../src/js/theme.js';
import { install, el } from './helpers/fake-dom.mjs';

test('resolution order: stored, then system, then light', () => {
  assert.equal(resolveTheme({ stored: 'dark', prefersDark: false }), 'dark');
  assert.equal(resolveTheme({ stored: 'light', prefersDark: true }), 'light');
  assert.equal(resolveTheme({ stored: null, prefersDark: true }), 'dark');
  assert.equal(resolveTheme({ stored: 'purple', prefersDark: false }), 'light');
  assert.equal(resolveTheme({}), 'light');
});

test('toggle labels name the action', () => {
  assert.equal(themeLabel('dark'), 'Switch to light theme');
  assert.equal(themeLabel('light'), 'Switch to dark theme');
});

function runSnippet(code, { stored, dark, throwing }) {
  const attrs = {};
  const ctx = {
    document: { documentElement: { setAttribute: (k, v) => (attrs[k] = v) } },
    localStorage: { getItem: () => { if (throwing) throw new Error('blocked'); return stored ?? null; } },
    matchMedia: () => ({ matches: dark }),
  };
  vm.runInNewContext(code, ctx);
  return attrs['data-theme'];
}

test('pre-paint snippet follows the contract and never throws', () => {
  const code = themeInitScript({ storageKey: 'originlabs-theme' });
  assert.match(code, /originlabs-theme/);
  assert.equal(runSnippet(code, { stored: 'dark', dark: false }), 'dark');
  assert.equal(runSnippet(code, { stored: null, dark: true }), 'dark');
  assert.equal(runSnippet(code, { stored: 'junk', dark: false }), 'light');
  assert.equal(runSnippet(code, { throwing: true, dark: true }), 'dark');
  assert.equal(runSnippet(code, { throwing: true, dark: false }), 'light');
});

test('storage key is escaped in the snippet', () => {
  const code = themeInitScript({ storageKey: '</script>"' });
  assert.ok(!code.includes('</script>'));
});

test('initTheme uses the configurable key and updates toggle labels', () => {
  const { store } = install({ stored: { 'gabarito-theme': 'dark' } });
  const root = el();
  const btn = el();
  globalThis.document.querySelectorAll = () => [btn];
  assert.equal(readStoredTheme('gabarito-theme'), 'dark');
  const c = initTheme({ storageKey: 'gabarito-theme', root });
  assert.equal(getTheme(root), 'dark');
  assert.equal(btn.attrs['aria-label'], 'Switch to light theme');
  c.toggle();
  assert.equal(getTheme(root), 'light');
  assert.equal(store['gabarito-theme'], 'light');
  assert.equal(btn.attrs['aria-label'], 'Switch to dark theme');
  c.destroy();
});
