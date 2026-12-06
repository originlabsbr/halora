// A very small DOM fake, enough for the behavior modules.
export function classList() {
  const set = new Set();
  return { add: (...c) => c.forEach((x) => set.add(x)), remove: (...c) => c.forEach((x) => set.delete(x)), contains: (c) => set.has(c), toggle(c, f) { (f ?? !set.has(c)) ? set.add(c) : set.delete(c); }, get list() { return [...set]; } };
}
export function el(rect = { top: 0, bottom: 10 }, attrs = {}) {
  const a = { ...attrs };
  return { nodeType: 1, classList: classList(), getBoundingClientRect: () => rect, getAttribute: (k) => (k in a ? a[k] : null), setAttribute: (k, v) => { a[k] = String(v); }, removeAttribute: (k) => { delete a[k]; }, matches: () => true, attrs: a };
}
export function install({ reduced = false, nodes = [], height = 800, io = true, stored = {} } = {}) {
  const listeners = {};
  const observed = [];
  const html = el();
  const document = {
    documentElement: html, body: {}, readyState: 'complete', hidden: false,
    querySelectorAll: () => nodes, querySelector: () => null,
    addEventListener: (t, f) => ((listeners[t] ||= []).push(f)), removeEventListener: (t, f) => { listeners[t] = (listeners[t] || []).filter((x) => x !== f); },
    dispatchEvent: (e) => (listeners[e.type] || []).forEach((f) => f(e)),
  };
  globalThis.document = document;
  globalThis.innerHeight = height;
  globalThis.requestAnimationFrame = (f) => { f(0); return 1; };
  globalThis.cancelAnimationFrame = () => {};
  globalThis.matchMedia = (q) => ({ matches: q.includes('reduced-motion') ? reduced : false, addEventListener() {}, removeEventListener() {} });
  globalThis.addEventListener = (t, f) => ((listeners[`w:${t}`] ||= []).push(f));
  globalThis.removeEventListener = () => {};
  globalThis.CustomEvent = class { constructor(type, init) { this.type = type; this.detail = init?.detail; } };
  globalThis.MutationObserver = class { observe() {} disconnect() {} };
  if (io) globalThis.IntersectionObserver = class { constructor(cb, opts) { this.cb = cb; this.opts = opts; IntersectionObserver.last = this; } observe(n) { observed.push(n); } unobserve() {} disconnect() {} };
  else delete globalThis.IntersectionObserver;
  const store = { ...stored };
  globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
  return { document, html, observed, listeners, store };
}
