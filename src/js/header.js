// Header scroll state: transparent bar at the top, glass pill after scrolling.
import { hasDOM } from './env.js';

export const DEFAULT_THRESHOLD = 24;

/** Pure rule for the scrolled state. */
export function isScrolled(scrollY, threshold = DEFAULT_THRESHOLD) {
  return scrollY > threshold;
}

/** Toggle `className` on the header element(s). Returns a destroy function. */
export function initHeader({ selector = '.ha-header', threshold = DEFAULT_THRESHOLD, className = 'is-scrolled', scroller } = {}) {
  if (!hasDOM() || typeof addEventListener !== 'function') return () => {};
  // `scroller` is an element (or selector) that scrolls instead of the window, for framed demos and app shells.
  const host = typeof scroller === 'string' ? document.querySelector(scroller) : scroller || null;
  const target = host || window;
  // headers are looked up beside the scroller (its parent), or in the whole document for the window
  const scope = host && host.parentElement ? host.parentElement : document;
  let scrolled = null;
  const update = () => {
    const next = isScrolled(host ? host.scrollTop : window.scrollY, threshold);
    if (next === scrolled) return;
    scrolled = next;
    scope.querySelectorAll(selector).forEach((el) => el.classList.toggle(className, next));
  };
  target.addEventListener('scroll', update, { passive: true });
  update();
  return () => target.removeEventListener('scroll', update);
}

export { initHeader as init };
