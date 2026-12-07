// The contrast pairs every Halora brand must satisfy. Shared by the test suite and the brand checker CLI.
import { contrast, over, parseColor } from './color.mjs';

export const TEXT_MIN = 4.5;
export const LARGE_MIN = 3;

// Every text/background pair the components use. Translucent backgrounds are composited on the canvas.
export const TEXT_PAIRS = [
  ['text', 'canvas'], ['text', 'surface'], ['text', 'surface-2'], ['text', 'glass'], ['text', 'raised'], ['text', 'raised-hover'], ['text', 'header-glass'],
  ['text-strong', 'canvas'], ['text-strong', 'surface'], ['text-strong', 'glass'],
  ['muted', 'canvas'], ['muted', 'surface'], ['muted', 'surface-2'], ['muted', 'glass'], ['muted', 'raised'], ['muted', 'header-glass'], ['muted', 'code-bg'],
  ['faint', 'canvas'], ['faint', 'surface'], ['faint', 'surface-2'], ['faint', 'glass'],
  ['accent-text', 'canvas'], ['accent-text', 'surface'], ['accent-text', 'surface-2'], ['accent-text', 'glass'], ['accent-text', 'raised'],
  ['on-accent', 'accent-fill'], ['on-accent', 'accent-fill-hover'],
  ['danger', 'canvas'], ['danger', 'surface'], ['success', 'canvas'], ['success', 'surface'], ['info', 'canvas'], ['info', 'surface'], ['warning', 'canvas'], ['warning', 'surface'],
  ['code-text', 'code-bg'], ['code-comment', 'code-bg'], ['code-keyword', 'code-bg'], ['code-string', 'code-bg'],
  ['code-function', 'code-bg'], ['code-number', 'code-bg'], ['code-constant', 'code-bg'], ['code-punct', 'code-bg'],
];
// Status colors used as text on a 6% tint of themselves (soft badges, alerts).
export const SOFT = ['accent-text', 'danger', 'success', 'info', 'warning', 'muted'];
export const LARGE_PAIRS = [['hl-from', 'canvas'], ['hl-to', 'canvas'], ['accent-text', 'canvas']];
export const UI_PAIRS = [['focus-ring', 'canvas'], ['focus-ring', 'surface'], ['focus-ring', 'surface-2']];

/** Run every check against one theme (a map of token name to value). Returns [{ name, ratio, min, ok }]. */
export function checkTheme(theme) {
  const canvas = parseColor(theme.canvas);
  const bgOf = (name) => over(parseColor(theme[name]), canvas);
  const out = [];
  const add = (name, ratio, min) => out.push({ name, ratio, min, ok: ratio >= min });
  const pairs = (list, min, kind) => {
    for (const [fg, bg] of list) if (theme[fg] && theme[bg]) add(`${kind} ${fg} on ${bg}`, contrast(parseColor(theme[fg]), bgOf(bg)), min);
  };
  pairs(TEXT_PAIRS, TEXT_MIN, 'text');
  pairs(LARGE_PAIRS, LARGE_MIN, 'large text');
  pairs(UI_PAIRS, LARGE_MIN, 'ui');
  for (const name of SOFT) {
    for (const surface of ['canvas', 'surface']) {
      if (!theme[name] || !theme[surface]) continue;
      const tint = over({ ...parseColor(theme[name]), a: 0.06 }, bgOf(surface));
      add(`soft ${name} on ${surface}`, contrast(parseColor(theme[name]), tint), TEXT_MIN);
      add(`text on a soft ${name} tint over ${surface}`, contrast(parseColor(theme.text), tint), TEXT_MIN);
      add(`muted on a soft ${name} tint over ${surface}`, contrast(parseColor(theme.muted), tint), TEXT_MIN);
    }
  }
  // Page text over the brightest point of the ambient light: the top light field with the hero halo stacked on it.
  if (theme['light-a'] && theme.halo) {
    // The top field drifts, so it is counted at half strength under a full-strength halo core.
    const la = parseColor(theme['light-a']);
    const peak = over(parseColor(theme.halo), over({ ...la, a: la.a / 2 }, canvas));
    for (const fg of ['text', 'muted', 'accent-text']) if (theme[fg]) add(`text ${fg} on the glow peak`, contrast(parseColor(theme[fg]), peak), TEXT_MIN);
  }
  return out;
}
