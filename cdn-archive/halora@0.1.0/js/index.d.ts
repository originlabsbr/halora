import * as theme from './theme.js';
import * as reveal from './reveal.js';
import * as header from './header.js';
import * as motion from './motion.js';
import * as dialog from './dialog.js';
import * as particles from './particles.js';

export const version: string;
export { theme, reveal, header, motion, dialog, particles };
export function init(options?: { themeKey?: string; reveal?: boolean; dialogs?: boolean; hash?: boolean }): void;
