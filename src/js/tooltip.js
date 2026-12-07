// Tooltips that meet WCAG 1.4.13: dismissible with Escape, hoverable, persistent. Wires aria-describedby.
import { hasDOM } from './env.js';

let uid = 0;

/** Wrap [data-ha-tooltip="text"] elements in a .ha-tooltip-wrap with a real role="tooltip" element. */
function build(scope) {
  for (const el of scope.querySelectorAll('[data-ha-tooltip]')) {
    if (el.closest('.ha-tooltip-wrap')) continue;
    const wrap = document.createElement('span');
    wrap.className = 'ha-tooltip-wrap';
    const tip = document.createElement('span');
    tip.className = 'ha-tooltip';
    tip.setAttribute('role', 'tooltip');
    tip.id = `ha-tt-${(uid += 1)}`;
    tip.textContent = el.getAttribute('data-ha-tooltip');
    el.before(wrap);
    wrap.append(el, tip);
  }
}

/**
 * Wire every `.ha-tooltip-wrap` under `root`. Escape hides the tooltip until the pointer or focus leaves.
 * Elements with data-ha-tooltip are wrapped automatically.
 */
export function initTooltips({ root } = {}) {
  if (!hasDOM()) return () => {};
  const scope = root || document;
  build(scope);
  const offs = [];
  for (const wrap of scope.querySelectorAll('.ha-tooltip-wrap')) {
    const tip = wrap.querySelector('[role="tooltip"]');
    const trigger = wrap.firstElementChild === tip ? null : wrap.firstElementChild;
    if (!tip || !trigger) continue;
    if (!tip.id) tip.id = `ha-tt-${(uid += 1)}`;
    const described = (trigger.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (!described.includes(tip.id)) trigger.setAttribute('aria-describedby', [...described, tip.id].join(' '));
    const dismiss = (e) => {
      if (e.key === 'Escape') wrap.setAttribute('data-dismissed', '');
    };
    const reset = () => wrap.removeAttribute('data-dismissed');
    document.addEventListener('keydown', dismiss);
    wrap.addEventListener('pointerleave', reset);
    wrap.addEventListener('focusout', reset);
    offs.push(() => {
      document.removeEventListener('keydown', dismiss);
      wrap.removeEventListener('pointerleave', reset);
      wrap.removeEventListener('focusout', reset);
    });
  }
  return () => offs.forEach((off) => off());
}

export { initTooltips as init };
