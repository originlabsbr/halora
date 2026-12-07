// Accessible dropdown menu: button trigger, arrow keys, Home and End, type-ahead, Escape, outside click.
import { hasDOM } from './env.js';

/** Pure keyboard rule for the item list. Returns the next index, or -1 for other keys. */
export function nextMenuIndex(key, index, count) {
  if (count <= 0) return -1;
  if (key === 'ArrowDown') return (index + 1) % count;
  if (key === 'ArrowUp') return (index - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return -1;
}

/** Type-ahead: the next label that starts with `query`, searching after `from` and wrapping. */
export function typeaheadIndex(labels, query, from = -1) {
  const q = query.toLowerCase();
  if (!q) return -1;
  for (let step = 1; step <= labels.length; step += 1) {
    const i = (from + step) % labels.length;
    if (labels[i].trim().toLowerCase().startsWith(q)) return i;
  }
  return -1;
}

const itemsOf = (menu) => [...menu.querySelectorAll('[role^="menuitem"]')].filter((i) => i.getAttribute('aria-disabled') !== 'true' && !i.hidden);

/**
 * Wire every `.ha-dropdown` (or `selector`) under `root`. Needs a trigger with aria-haspopup="menu" and a
 * `[role="menu"]` list that starts hidden. Items are role="menuitem" (or menuitemcheckbox, menuitemradio).
 */
export function initMenus({ root, selector = '.ha-dropdown' } = {}) {
  if (!hasDOM()) return () => {};
  const scope = root || document;
  const offs = [];
  for (const el of scope.querySelectorAll(selector)) {
    const trigger = el.querySelector('[aria-haspopup]');
    const menu = el.querySelector('[role="menu"]');
    if (!trigger || !menu) continue;
    let typed = '';
    let typedTimer = 0;
    const open = (where = 'first') => {
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      const items = itemsOf(menu);
      const target = where === 'last' ? items[items.length - 1] : items[0];
      if (target) target.focus();
    };
    const close = (focusTrigger = true) => {
      if (menu.hidden) return;
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (focusTrigger) trigger.focus();
    };
    const onTrigger = (e) => {
      if (e.type === 'click') {
        if (menu.hidden) open();
        else close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        open('first');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        open('last');
      }
    };
    const onMenuKey = (e) => {
      const items = itemsOf(menu);
      const i = items.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'Tab') {
        close(false);
      } else if (e.key === ' ' || e.key === 'Enter') {
        if (i >= 0) {
          e.preventDefault();
          items[i].click();
        }
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typed += e.key;
        clearTimeout(typedTimer);
        typedTimer = setTimeout(() => (typed = ''), 600);
        const j = typeaheadIndex(items.map((x) => x.textContent), typed, typed.length > 1 ? i - 1 : i);
        if (j >= 0) items[j].focus();
      } else {
        const j = nextMenuIndex(e.key, i, items.length);
        if (j >= 0) {
          e.preventDefault();
          items[j].focus();
        }
      }
    };
    const onMenuClick = (e) => {
      const item = e.target.closest('[role^="menuitem"]');
      if (item && item.getAttribute('aria-disabled') !== 'true' && item.getAttribute('role') !== 'menuitemcheckbox') close();
    };
    const onOutside = (e) => {
      if (!menu.hidden && !el.contains(e.target)) close(false);
    };
    trigger.setAttribute('aria-expanded', String(!menu.hidden));
    trigger.addEventListener('click', onTrigger);
    trigger.addEventListener('keydown', onTrigger);
    menu.addEventListener('keydown', onMenuKey);
    menu.addEventListener('click', onMenuClick);
    document.addEventListener('click', onOutside);
    offs.push(() => {
      clearTimeout(typedTimer);
      trigger.removeEventListener('click', onTrigger);
      trigger.removeEventListener('keydown', onTrigger);
      menu.removeEventListener('keydown', onMenuKey);
      menu.removeEventListener('click', onMenuClick);
      document.removeEventListener('click', onOutside);
    });
  }
  return () => offs.forEach((off) => off());
}

export { initMenus as init };
