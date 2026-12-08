// Header scroll state: transparent bar at the top, glass pill after scrolling.
// Header menu: a toggle that opens a panel with the primary links on narrow screens.
import { hasDOM } from './env.js';

export const DEFAULT_THRESHOLD = 24;
/** Width from which the inline nav shows and the menu closes. Matches header.css. */
export const MENU_BREAKPOINT = 900;

/** Pure rule for the scrolled state. */
export function isScrolled(scrollY, threshold = DEFAULT_THRESHOLD) {
  return scrollY > threshold;
}

/**
 * Wire every `[data-ha-header-menu]` toggle to the panel named by its aria-controls.
 * Closes on Escape (focus returns to the toggle), on a click outside, on a link click inside the panel,
 * and when the viewport grows past the breakpoint. Labels come from data-label-open and data-label-close.
 */
export function initHeaderMenu({ root } = {}) {
  if (!hasDOM()) return () => {};
  const scope = root || document;
  const offs = [];
  scope.querySelectorAll('[data-ha-header-menu]').forEach((button) => {
    const panel = document.getElementById(button.getAttribute('aria-controls') || '');
    if (!panel) return;
    const header = button.closest('.ha-header');
    const labelOpen = button.dataset.labelOpen || button.getAttribute('aria-label') || 'Open menu';
    const labelClose = button.dataset.labelClose || 'Close menu';
    const set = (open, { focus = false } = {}) => {
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? labelClose : labelOpen);
      panel.hidden = !open;
      if (header) header.classList.toggle('is-menu-open', open);
      if (!open && focus) button.focus();
    };
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    const onToggle = () => {
      set(!isOpen());
      if (isOpen()) panel.querySelector('a, button')?.focus({ preventScroll: true });
    };
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        set(false, { focus: true });
      }
    };
    const onDoc = (e) => {
      if (isOpen() && !panel.contains(e.target) && !button.contains(e.target)) set(false);
    };
    const onPanel = (e) => {
      if (e.target.closest('a[href]')) set(false);
    };
    const onResize = () => {
      if (window.innerWidth >= MENU_BREAKPOINT && isOpen()) set(false);
    };
    set(false);
    button.addEventListener('click', onToggle);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onDoc);
    panel.addEventListener('click', onPanel);
    addEventListener('resize', onResize, { passive: true });
    offs.push(() => {
      button.removeEventListener('click', onToggle);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDoc);
      panel.removeEventListener('click', onPanel);
      removeEventListener('resize', onResize);
    });
  });
  return () => offs.forEach((off) => off());
}

/**
 * Toggle `className` on the header element(s) and wire header menus. Returns a destroy function.
 * Pass `menu: false` to wire the menu yourself with initHeaderMenu.
 */
export function initHeader({ selector = '.ha-header', threshold = DEFAULT_THRESHOLD, className = 'is-scrolled', scroller, menu = true } = {}) {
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
  const offMenu = menu && !host ? initHeaderMenu() : () => {};
  return () => {
    target.removeEventListener('scroll', update);
    offMenu();
  };
}

export { initHeader as init };
