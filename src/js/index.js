import * as theme from './theme.js';
import * as reveal from './reveal.js';
import * as header from './header.js';
import * as motion from './motion.js';
import * as dialog from './dialog.js';
import * as particles from './particles.js';

export const version = typeof __HALORA_VERSION__ === 'string' ? __HALORA_VERSION__ : 'dev';

export { theme, reveal, header, motion, dialog, particles };

/**
 * One call for the common case: theme wiring, header scroll state, reveal, pause switch and dialogs.
 * Options: themeKey (storage key), reveal (false to skip), dialogs (false to skip), hash (dialog deep links).
 */
export function init({ themeKey = 'theme', reveal: withReveal = true, dialogs = true, hash = false } = {}) {
  const run = () => {
    theme.initTheme({ storageKey: themeKey });
    header.initHeader();
    motion.initMotionSwitch();
    if (withReveal) reveal.startReveal();
    if (dialogs) dialog.initDialogs({ hash });
  };
  if (typeof document === 'object' && document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
}
