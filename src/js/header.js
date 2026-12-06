// Header scroll state: transparent bar at the top, glass pill after scrolling.
import { hasDOM } from './env.js';

export const DEFAULT_THRESHOLD = 24;

/** Pure rule for the scrolled state. */
export function isScrolled(scrollY, threshold = DEFAULT_THRESHOLD) {
  return scrollY > threshold;
}

/** Toggle `className` on the header element(s). Returns a destroy function. */
export function initHeader({ selector = '.ha-header', threshold = DEFAULT_THRESHOLD, className = 'is-scrolled' } = {}) {
  if (!hasDOM() || typeof addEventListener !== 'function') return () => {};
  let scrolled = null;
  const update = () => {
    const next = isScrolled(window.scrollY, threshold);
    if (next === scrolled) return;
    scrolled = next;
    document.querySelectorAll(selector).forEach((el) => el.classList.toggle(className, next));
  };
  addEventListener('scroll', update, { passive: true });
  update();
  return () => removeEventListener('scroll', update);
}

export { initHeader as init };
