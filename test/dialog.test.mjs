import test from 'node:test';
import assert from 'node:assert/strict';
import { isBackdropClick, idFromHash, openDialog, closeDialog } from '../src/js/dialog.js';
import { install } from './helpers/fake-dom.mjs';

const dialogFake = (id = 'cv') => {
  const d = { id, open: false, rect: { left: 100, right: 500, top: 100, bottom: 400 }, calls: [], getBoundingClientRect() { return this.rect; }, showModal() { this.open = true; this.calls.push('showModal'); }, close() { this.open = false; this.calls.push('close'); this.onclose?.(); }, setAttribute() {}, removeAttribute() {} };
  return d;
};

test('backdrop click is outside the dialog box and targets the dialog', () => {
  const d = dialogFake();
  assert.equal(isBackdropClick({ target: d, clientX: 10, clientY: 10 }, d), true);
  assert.equal(isBackdropClick({ target: d, clientX: 200, clientY: 200 }, d), false); // empty space inside
  assert.equal(isBackdropClick({ target: {}, clientX: 10, clientY: 10 }, d), false);
});

test('hash parsing', () => {
  assert.equal(idFromHash('#cv'), 'cv');
  assert.equal(idFromHash('cv'), 'cv');
  assert.equal(idFromHash(''), '');
});

test('open and close call the native methods once', () => {
  install();
  const d = dialogFake();
  openDialog(d, { trigger: { focus() {} } });
  openDialog(d);
  assert.deepEqual(d.calls, ['showModal']);
  closeDialog(d);
  closeDialog(d);
  assert.deepEqual(d.calls, ['showModal', 'close']);
});
