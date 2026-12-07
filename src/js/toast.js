// Toasts: a polite live region, auto dismissal that pauses on hover and focus, optional close button.
import { hasDOM } from './env.js';

export const DEFAULT_DURATION = 5000;
export const MAX_VISIBLE = 4;
const TONES = ['info', 'success', 'warning', 'danger'];

/** Danger toasts interrupt (role alert). The rest are polite status messages. */
export function toastRole(tone) {
  return tone === 'danger' ? 'alert' : 'status';
}

function region(position) {
  let el = document.querySelector('.ha-toast-region');
  if (!el) {
    el = document.createElement('div');
    el.className = 'ha-toast-region';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Notifications');
    document.body.append(el);
  }
  el.classList.toggle('ha-toast-region--top', position === 'top');
  return el;
}

const closeIcon = () => {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M6 6l12 12M18 6 6 18');
  svg.append(path);
  return svg;
};

/**
 * Show a toast. Options: title, text, tone (info, success, warning, danger), duration in ms (0 keeps it open),
 * dismissible (default true), position ('bottom' or 'top'). Returns { el, dismiss }.
 */
export function toast({ title = '', text = '', tone = 'info', duration = DEFAULT_DURATION, dismissible = true, position = 'bottom' } = {}) {
  if (!hasDOM()) return { el: null, dismiss: () => {} };
  const host = region(position);
  const el = document.createElement('div');
  el.className = `ha-toast${TONES.includes(tone) && tone !== 'info' ? ` ha-toast--${tone}` : ''}`;
  el.setAttribute('role', toastRole(tone));
  const body = document.createElement('div');
  body.className = 'ha-toast__body';
  if (title) {
    const t = document.createElement('strong');
    t.className = 'ha-toast__title';
    t.textContent = title;
    body.append(t);
  }
  if (text) {
    const p = document.createElement('span');
    p.className = 'ha-toast__text';
    p.textContent = text;
    body.append(p);
  }
  el.append(body);
  let timer = 0;
  let remaining = duration;
  let startedAt = 0;
  let gone = false;
  let paused = false;
  const dismiss = () => {
    if (gone) return;
    gone = true;
    clearTimeout(timer);
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 260);
  };
  const start = () => {
    if (!duration) return;
    startedAt = Date.now();
    timer = setTimeout(dismiss, remaining);
  };
  const pause = () => {
    if (!duration || gone || paused) return;
    paused = true;
    clearTimeout(timer);
    remaining -= Date.now() - startedAt;
  };
  const resume = () => {
    if (!paused || gone) return;
    paused = false;
    start();
  };
  if (dismissible) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ha-icon-button ha-icon-button--sm ha-icon-button--plain ha-toast__close';
    btn.setAttribute('aria-label', 'Dismiss notification');
    btn.append(closeIcon());
    btn.addEventListener('click', dismiss);
    el.append(btn);
  }
  el.addEventListener('pointerenter', pause);
  el.addEventListener('pointerleave', resume);
  el.addEventListener('focusin', pause);
  el.addEventListener('focusout', resume);
  host.append(el);
  while (host.children.length > MAX_VISIBLE) host.firstElementChild.remove();
  start();
  return { el, dismiss };
}

export { toast as init };
