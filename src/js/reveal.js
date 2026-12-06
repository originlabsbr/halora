// Scroll reveal (v3 rules). Content is hidden only while this script runs with motion allowed
// (html.ha-reveal-on). Elements on screen or above it are shown on every call, threshold is 0 with no
// negative rootMargin, new nodes are picked up, and everything is shown for print, no IntersectionObserver,
// reduced motion and the pause switch.
import { docRoot, hasDOM, media, onMediaChange } from './env.js';
import { motionAllowed, REDUCED_QUERY } from './motion.js';

export const ROOT_CLASS = 'ha-reveal-on';
export const DEFAULT_SELECTOR = '.ha-reveal';

/** Decide from an element box what to do with it: 'instant' (already above), 'now' (on screen) or 'wait'. */
export function initialState(rect, viewportHeight) {
  if (rect.bottom <= 0) return 'instant';
  if (rect.top < viewportHeight) return 'now';
  return 'wait';
}

export function canReveal() {
  return motionAllowed() && typeof IntersectionObserver === 'function';
}

let activeTeardown = null;

/**
 * Start (or restart) the reveal. Idempotent: a second call tears the first down and rescans.
 * Options: root (default document), selector, visibleClass, instantClass, observeMutations.
 * Returns the teardown function.
 */
export function startReveal(options = {}) {
  if (activeTeardown) activeTeardown();
  if (!hasDOM()) return () => {};
  const {
    root = document,
    selector = DEFAULT_SELECTOR,
    visibleClass = 'is-visible',
    instantClass = 'is-instant',
    observeMutations = true,
  } = options;
  const html = docRoot();

  const showAll = () => {
    html.classList.remove(ROOT_CLASS);
    root.querySelectorAll(selector).forEach((node) => node.classList.add(visibleClass));
  };

  if (!canReveal()) {
    showAll();
    activeTeardown = null;
    return () => {};
  }

  html.classList.add(ROOT_CLASS);

  const show = (node, instant) => {
    if (instant) {
      node.classList.add(instantClass, visibleClass);
      requestAnimationFrame(() => requestAnimationFrame(() => node.classList.remove(instantClass)));
    } else {
      requestAnimationFrame(() => node.classList.add(visibleClass));
    }
  };

  // threshold 0 and no negative rootMargin: any visible pixel reveals the element
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target, false);
        io.unobserve(entry.target);
      }
    },
    { threshold: 0 },
  );

  const track = (node) => {
    if (node.classList.contains(visibleClass)) return;
    const state = initialState(node.getBoundingClientRect(), innerHeight);
    if (state === 'wait') io.observe(node);
    else show(node, state === 'instant');
  };

  root.querySelectorAll(selector).forEach(track);

  let mo = null;
  if (observeMutations && typeof MutationObserver === 'function' && document.body) {
    mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((added) => {
          if (added.nodeType !== 1) return;
          if (added.matches && added.matches(selector)) track(added);
          if (added.querySelectorAll) added.querySelectorAll(selector).forEach(track);
        });
      }
    });
    mo.observe(root === document ? document.body : root, { childList: true, subtree: true });
  }

  const onChange = () => {
    if (!canReveal()) showAll();
  };
  const offMedia = onMediaChange(media(REDUCED_QUERY), onChange);
  document.addEventListener('ha:motionchange', onChange);
  addEventListener('beforeprint', showAll);

  const teardown = () => {
    io.disconnect();
    if (mo) mo.disconnect();
    offMedia();
    document.removeEventListener('ha:motionchange', onChange);
    removeEventListener('beforeprint', showAll);
    if (activeTeardown === teardown) activeTeardown = null;
  };
  activeTeardown = teardown;
  return teardown;
}

/** Show everything right now and drop the hidden state. */
export function revealAll({ root = document, selector = DEFAULT_SELECTOR, visibleClass = 'is-visible' } = {}) {
  if (!hasDOM()) return;
  docRoot().classList.remove(ROOT_CLASS);
  root.querySelectorAll(selector).forEach((node) => node.classList.add(visibleClass));
}

export { startReveal as init };
