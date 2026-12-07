// Accessible tabs: roving tabindex, arrow keys, Home and End, automatic or manual activation.
import { emit, hasDOM } from './env.js';

/** Pure keyboard rule. Returns the next index for a key, or -1 when the key is not a navigation key. */
export function nextTabIndex(key, index, count, { vertical = false, rtl = false } = {}) {
  if (count <= 0) return -1;
  const prev = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
  const next = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
  if (key === next) return (index + 1) % count;
  if (key === prev) return (index - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return -1;
}

/** Select one tab of a tablist and show its panel. */
export function selectTab(tab, { focus = false } = {}) {
  const list = tab.closest('[role="tablist"]');
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = t.getAttribute('aria-controls') && document.getElementById(t.getAttribute('aria-controls'));
    if (panel) panel.hidden = !on;
  }
  if (focus) tab.focus();
  emit('ha:tabchange', { tab });
}

/**
 * Wire every `.ha-tabs` (or `selector`) under `root`. Tabs need role="tab" and aria-controls, panels role="tabpanel".
 * Add data-manual to a .ha-tabs for manual activation (Enter or Space selects). With `hash: true` a tab whose
 * aria-controls matches location.hash is selected on load.
 */
export function initTabs({ root, selector = '.ha-tabs', hash = false } = {}) {
  if (!hasDOM()) return () => {};
  const scope = root || document;
  const offs = [];
  for (const el of scope.querySelectorAll(selector)) {
    const list = el.querySelector('[role="tablist"]');
    if (!list) continue;
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    if (!tabs.length) continue;
    const manual = el.hasAttribute('data-manual');
    const vertical = list.getAttribute('aria-orientation') === 'vertical';
    const rtl = getComputedStyle(list).direction === 'rtl';
    const wanted = hash && location.hash ? tabs.find((t) => t.getAttribute('aria-controls') === location.hash.slice(1)) : null;
    selectTab(wanted || tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
    const onClick = (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab && !tab.disabled && tabs.includes(tab)) selectTab(tab);
    };
    const onKey = (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (!tab || !tabs.includes(tab)) return;
      if (manual && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        selectTab(tab);
        return;
      }
      const enabled = tabs.filter((t) => !t.disabled);
      const i = nextTabIndex(e.key, enabled.indexOf(tab), enabled.length, { vertical, rtl });
      if (i < 0) return;
      e.preventDefault();
      if (manual) enabled[i].focus();
      else selectTab(enabled[i], { focus: true });
    };
    list.addEventListener('click', onClick);
    list.addEventListener('keydown', onKey);
    offs.push(() => {
      list.removeEventListener('click', onClick);
      list.removeEventListener('keydown', onKey);
    });
  }
  return () => offs.forEach((off) => off());
}

export { initTabs as init };
