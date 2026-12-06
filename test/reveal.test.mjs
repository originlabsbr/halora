import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initialState, startReveal } from '../src/js/reveal.js';
import { install, el } from './helpers/fake-dom.mjs';

test('initial state rules', () => {
  assert.equal(initialState({ top: -300, bottom: -10 }, 800), 'instant'); // above: no animation
  assert.equal(initialState({ top: 100, bottom: 300 }, 800), 'now'); // on screen
  assert.equal(initialState({ top: 799, bottom: 900 }, 800), 'now'); // any visible pixel
  assert.equal(initialState({ top: 800, bottom: 900 }, 800), 'wait');
});

test('observer uses threshold 0 and no negative rootMargin', () => {
  const nodes = [el({ top: 2000, bottom: 2100 })];
  const env = install({ nodes });
  startReveal();
  assert.deepEqual(IntersectionObserver.last.opts, { threshold: 0 });
  assert.equal(env.observed.length, 1);
  assert.ok(env.html.classList.contains('ha-reveal-on'));
});

test('on-screen and above-screen elements are shown without waiting', () => {
  const above = el({ top: -400, bottom: -100 });
  const visible = el({ top: 100, bottom: 200 });
  const below = el({ top: 1500, bottom: 1600 });
  install({ nodes: [above, visible, below] });
  startReveal();
  assert.ok(above.classList.contains('is-visible'));
  assert.ok(visible.classList.contains('is-visible'));
  assert.ok(!below.classList.contains('is-visible'));
});

test('reduced motion shows everything and never sets the hidden state', () => {
  const node = el({ top: 5000, bottom: 5100 });
  const env = install({ nodes: [node], reduced: true });
  startReveal();
  assert.ok(node.classList.contains('is-visible'));
  assert.ok(!env.html.classList.contains('ha-reveal-on'));
});

test('paused motion shows everything', () => {
  const node = el({ top: 5000, bottom: 5100 });
  const env = install({ nodes: [node] });
  env.html.setAttribute('data-motion', 'off');
  startReveal();
  assert.ok(node.classList.contains('is-visible'));
  assert.ok(!env.html.classList.contains('ha-reveal-on'));
});

test('without IntersectionObserver everything is shown', () => {
  const node = el({ top: 5000, bottom: 5100 });
  const env = install({ nodes: [node], io: false });
  startReveal();
  assert.ok(node.classList.contains('is-visible'));
  assert.ok(!env.html.classList.contains('ha-reveal-on'));
});

test('beforeprint reveals everything; teardown is idempotent', () => {
  const node = el({ top: 5000, bottom: 5100 });
  const env = install({ nodes: [node] });
  const stop = startReveal();
  env.listeners['w:beforeprint'].forEach((f) => f());
  assert.ok(node.classList.contains('is-visible'));
  stop();
  stop();
  startReveal();
  startReveal(); // second call replaces the first without throwing
});

test('CSS hides content only under html.ha-reveal-on', () => {
  const css = readFileSync(new URL('../src/css/components/reveal.css', import.meta.url), 'utf8');
  const hiding = css.split('}').filter((rule) => /opacity:\s*0\b/.test(rule));
  assert.ok(hiding.length > 0);
  for (const rule of hiding) assert.match(rule, /html\.ha-reveal-on\s/);
});
