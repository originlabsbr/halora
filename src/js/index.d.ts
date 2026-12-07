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

export const version: string;
export { theme, reveal, header, motion, dialog, particles, tabs, menu, tooltip, toast };
export function init(options?: {
  themeKey?: string;
  reveal?: boolean;
  dialogs?: boolean;
  hash?: boolean;
  tabs?: boolean;
  menus?: boolean;
  tooltips?: boolean;
}): void;
