import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const css = await readFile(new URL('../src/css/components/toggles.css', import.meta.url), 'utf8');

test('theme toggle: no rule shows every svg, which would show sun and moon together', () => {
  // A plain `.ha-theme-toggle svg { display: block }` (or :where(svg)) ties with the hide rule and wins by order.
  const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({ sel: sel.trim(), body }));
  for (const { sel, body } of blocks) {
    if (!/display:\s*block/.test(body)) continue;
    const showsAllSvgs = /\.ha-theme-toggle\s+(:where\()?svg\)?\s*$/m.test(sel);
    assert.equal(showsAllSvgs, false, `rule "${sel}" would show both icons`);
  }
});

test('theme toggle: sun and moon are hidden by default and shown per theme', () => {
  assert.match(css, /\.ha-theme-toggle__sun,\s*\.ha-theme-toggle__moon\s*\{\s*display:\s*none;/);
  assert.match(css, /\[data-theme='dark'\] \.ha-theme-toggle__sun/);
  assert.match(css, /\[data-theme='light'\] \.ha-theme-toggle__moon/);
});
