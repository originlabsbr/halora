import * as theme from './theme.js';
import * as reveal from './reveal.js';
import * as header from './header.js';
import * as motion from './motion.js';
import * as dialog from './dialog.js';
import * as particles from './particles.js';
import * as tabs from './tabs.js';
import * as menu from './menu.js';
import * as tooltip from './tooltip.js';
import * as toast from './toast.js';

export const version = typeof __HALORA_VERSION__ === 'string' ? __HALORA_VERSION__ : 'dev';

export { theme, reveal, header, motion, dialog, particles, tabs, menu, tooltip, toast };

/**
 * One call for the common case: theme wiring, header scroll state, reveal, pause switch, dialogs, tabs, menus and tooltips.
 * Options: themeKey (storage key), reveal (false to skip), dialogs (false to skip), hash (dialog and tab deep links),
 * tabs, menus, tooltips (false to skip).
 */
export function init({ themeKey = 'theme', reveal: withReveal = true, dialogs = true, hash = false, tabs: withTabs = true, menus = true, tooltips = true } = {}) {
  const run = () => {
    theme.initTheme({ storageKey: themeKey });
    header.initHeader();
    motion.initMotionSwitch();
    if (withReveal) reveal.startReveal();
    if (dialogs) dialog.initDialogs({ hash });
    if (withTabs) tabs.initTabs({ hash });
    if (menus) menu.initMenus();
    if (tooltips) tooltip.initTooltips();
  };
  if (typeof document === 'object' && document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
}
