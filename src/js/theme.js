// Theme contract: data-theme on <html>, stored choice, then prefers-color-scheme, then light.
import { docRoot, emit, hasDOM, media, onMediaChange, safeStorage } from './env.js';

export const THEMES = ['light', 'dark'];
export const DEFAULT_STORAGE_KEY = 'theme';
export const DEFAULT_LABELS = { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' };

export const isTheme = (value) => value === 'light' || value === 'dark';

/** Pure resolution: a valid stored choice wins, then the OS preference, then light. */
export function resolveTheme({ stored, prefersDark } = {}) {
  if (isTheme(stored)) return stored;
  return prefersDark ? 'dark' : 'light';
}

export function readStoredTheme(storageKey = DEFAULT_STORAGE_KEY, storage = safeStorage()) {
  try {
    const value = storage ? storage.getItem(storageKey) : null;
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function systemPrefersDark() {
  const mql = media('(prefers-color-scheme: dark)');
  return Boolean(mql && mql.matches);
}

export function getTheme(root = docRoot()) {
  return root && root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

/** The aria-label for a toggle: it names the action, not the state. */
export function themeLabel(theme, labels = DEFAULT_LABELS) {
  return theme === 'dark' ? labels.toLight : labels.toDark;
}

/**
 * The pre-paint snippet as a string. Inline it in <head> (or serve dist/theme-init.js) so the
 * attribute is set before first paint. It never throws.
 */
export function themeInitScript({ storageKey = DEFAULT_STORAGE_KEY } = {}) {
  const key = JSON.stringify(String(storageKey)).replace(/</g, '\\u003c');
  return (
    '(function(){var d=document.documentElement,t="light",q="(prefers-color-scheme: dark)";' +
    `try{var s=localStorage.getItem(${key});if(s==="light"||s==="dark")t=s;else if(matchMedia(q).matches)t="dark"}` +
    'catch(e){try{if(matchMedia(q).matches)t="dark"}catch(_){}}' +
    'd.setAttribute("data-theme",t)})();'
  );
}

function syncToggles(theme, selector, labels) {
  if (!hasDOM()) return;
  const label = themeLabel(theme, labels);
  document.querySelectorAll(selector).forEach((el) => {
    el.setAttribute('aria-label', label);
    el.setAttribute('title', label);
  });
}

/**
 * Wire the theme. Returns a controller. Safe to call again: the previous controller is destroyed first.
 * Options: storageKey, toggleSelector, labels, root, storage, persist.
 */
let activeController = null;

export function initTheme(options = {}) {
  const {
    storageKey = DEFAULT_STORAGE_KEY,
    toggleSelector = '[data-ha-theme-toggle]',
    labels = DEFAULT_LABELS,
    root = docRoot(),
    storage = safeStorage(),
    onChange,
  } = options;

  if (activeController) activeController.destroy();
  if (!root) return { theme: 'light', set() {}, toggle() {}, destroy() {} };

  const apply = (theme, { persist }) => {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        if (storage) storage.setItem(storageKey, theme);
      } catch {
        /* storage can be blocked; the choice then lasts for the page only */
      }
    }
    syncToggles(theme, toggleSelector, labels);
    emit('ha:themechange', { theme });
    if (typeof onChange === 'function') onChange(theme);
  };

  const stored = readStoredTheme(storageKey, storage);
  const current = root.getAttribute('data-theme');
  const initial = isTheme(current) ? current : resolveTheme({ stored, prefersDark: systemPrefersDark() });
  root.setAttribute('data-theme', initial);
  syncToggles(initial, toggleSelector, labels);

  const controller = {
    get theme() {
      return getTheme(root);
    },
    set(theme) {
      if (isTheme(theme)) apply(theme, { persist: true });
    },
    toggle() {
      apply(getTheme(root) === 'dark' ? 'light' : 'dark', { persist: true });
    },
    destroy() {
      document.removeEventListener('click', onClick);
      if (typeof removeEventListener === 'function') removeEventListener('storage', onStorage);
      offMedia();
      if (activeController === controller) activeController = null;
    },
  };

  const onClick = (event) => {
    const target = event.target;
    if (target && typeof target.closest === 'function' && target.closest(toggleSelector)) controller.toggle();
  };
  const onStorage = (event) => {
    if (event.key === storageKey && isTheme(event.newValue)) apply(event.newValue, { persist: false });
  };
  // Follow OS changes only while the visitor has not chosen.
  const offMedia = onMediaChange(media('(prefers-color-scheme: dark)'), (event) => {
    if (!readStoredTheme(storageKey, storage)) apply(event.matches ? 'dark' : 'light', { persist: false });
  });

  document.addEventListener('click', onClick);
  if (typeof addEventListener === 'function') addEventListener('storage', onStorage);
  activeController = controller;
  return controller;
}

export { initTheme as init };
