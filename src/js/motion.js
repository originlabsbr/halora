// Motion preferences: prefers-reduced-motion plus the visitor's pause switch (html[data-motion="off"]).
import { docRoot, emit, hasDOM, media, onMediaChange, safeStorage } from './env.js';

export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion() {
  const mql = media(REDUCED_QUERY);
  return Boolean(mql && mql.matches);
}

/** 'off' when the visitor paused animations, otherwise 'on'. */
export function getMotion(root = docRoot()) {
  return root && root.getAttribute('data-motion') === 'off' ? 'off' : 'on';
}

/** True when motion may run: not reduced, not paused. */
export function motionAllowed(root = docRoot()) {
  return !prefersReducedMotion() && getMotion(root) === 'on';
}

export function setMotion(state, { root = docRoot(), storageKey = null, storage = safeStorage() } = {}) {
  if (!root) return;
  if (state === 'off') root.setAttribute('data-motion', 'off');
  else root.removeAttribute('data-motion');
  if (storageKey) {
    try {
      if (storage) {
        if (state === 'off') storage.setItem(storageKey, 'off');
        else storage.removeItem(storageKey);
      }
    } catch {
      /* ignore blocked storage */
    }
  }
  emit('ha:motionchange', { motion: state === 'off' ? 'off' : 'on' });
}

/** Subscribe to anything that changes whether motion may run. Returns an unsubscribe function. */
export function onMotionChange(callback) {
  if (!hasDOM()) return () => {};
  const handler = () => callback(motionAllowed());
  document.addEventListener('ha:motionchange', handler);
  const off = onMediaChange(media(REDUCED_QUERY), handler);
  return () => {
    document.removeEventListener('ha:motionchange', handler);
    off();
  };
}

let activeOff = null;

/** Wire pause switches. The button keeps one label; aria-pressed="true" means animations are paused. */
export function initMotionSwitch({ selector = '[data-ha-motion-toggle]', storageKey = null } = {}) {
  if (activeOff) activeOff();
  if (!hasDOM()) return () => {};
  const storage = safeStorage();
  if (storageKey) {
    try {
      if (storage && storage.getItem(storageKey) === 'off') setMotion('off', { storageKey: null });
    } catch {
      /* ignore */
    }
  }
  const sync = () => {
    const paused = getMotion() === 'off';
    document.querySelectorAll(selector).forEach((el) => el.setAttribute('aria-pressed', String(paused)));
  };
  const onClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function' || !target.closest(selector)) return;
    setMotion(getMotion() === 'off' ? 'on' : 'off', { storageKey, storage });
  };
  document.addEventListener('click', onClick);
  document.addEventListener('ha:motionchange', sync);
  sync();
  activeOff = () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('ha:motionchange', sync);
    activeOff = null;
  };
  return activeOff;
}

export { initMotionSwitch as init };
