// Tiny environment guards so every module is safe to import on the server.

export const hasDOM = () => typeof document === 'object' && document !== null && typeof document.documentElement === 'object';

export const docRoot = () => (hasDOM() ? document.documentElement : null);

export function safeStorage() {
  try {
    return typeof localStorage === 'object' ? localStorage : null;
  } catch {
    return null;
  }
}

export function media(query) {
  try {
    return typeof matchMedia === 'function' ? matchMedia(query) : null;
  } catch {
    return null;
  }
}

/** Add a change listener to a MediaQueryList across old and new browsers. Returns an unsubscribe function. */
export function onMediaChange(mql, handler) {
  if (!mql) return () => {};
  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }
  if (typeof mql.addListener === 'function') {
    mql.addListener(handler);
    return () => mql.removeListener(handler);
  }
  return () => {};
}

export function emit(name, detail) {
  if (!hasDOM() || typeof CustomEvent !== 'function') return;
  document.dispatchEvent(new CustomEvent(name, { detail }));
}
