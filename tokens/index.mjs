// Halora token source. Everything the build emits (CSS, JSON, Tailwind preset, types) comes from this file.
// Names are semantic and unprefixed here; the build adds the `--ha-` prefix.

export const PREFIX = 'ha';

/** Brand independent tokens: scales and structure. Emitted once on :root. */
export const structure = {
  font: {
    // Per-brand families live in the brand definitions below.
    'weight-regular': '400',
    'weight-medium': '500',
    'weight-semibold': '600',
  },
  text: {
    // size, then line-height and letter-spacing per step
    display: 'clamp(2.75rem, 9.5vw, 5.75rem)',
    h1: 'clamp(2.25rem, 6vw, 3.75rem)',
    h2: 'clamp(1.75rem, 4vw, 2.5rem)',
    h3: '1.25rem',
    lede: 'clamp(1.125rem, 1.6vw, 1.25rem)',
    body: '1rem',
    small: '0.9375rem',
    caption: '0.8125rem',
  },
  leading: {
    display: '0.98',
    h1: '1.04',
    h2: '1.1',
    h3: '1.25',
    lede: '1.6',
    body: '1.6',
    small: '1.5',
    caption: '1.4',
    prose: '1.7',
  },
  tracking: {
    display: '-0.04em',
    h1: '-0.03em',
    h2: '-0.03em',
    h3: '-0.02em',
    label: '0.12em',
    mono: '0.04em',
  },
  space: {
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.5rem',
    6: '2rem',
    7: '3rem',
    8: '4rem',
    9: '6rem',
    10: '8rem',
    gutter: '24px',
    section: 'clamp(112px, 14vw, 160px)',
    'section-tight': 'clamp(56px, 8vw, 88px)',
    'anchor-pad': '0px',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '18px',
    card: '24px',
    pill: '999px',
  },
  motion: {
    ease: 'cubic-bezier(0.32, 0.72, 0, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    'dur-fast': '140ms',
    'dur-base': '300ms',
    'dur-slow': '500ms',
    'dur-reveal': '700ms',
    'reveal-distance': '24px',
    'stagger-max': '240ms',
  },
  z: {
    lights: '-1',
    base: '0',
    sticky: '20',
    header: '50',
    drawer: '60',
    popover: '70',
    dialog: '100',
    toast: '200',
    skip: '300',
  },
  breakpoint: {
    sm: '480px',
    md: '640px',
    lg: '900px',
    xl: '1120px',
  },
  container: {
    page: '1120px',
    narrow: '720px',
    prose: '68ch',
    pill: '720px',
    'header-height': '72px',
    'header-height-mobile': '64px',
    'header-pill-height': '60px',
    'tap-target': '44px',
  },
};

// Color sets. `light` and `dark` must define the same keys for every brand.
const haloraLight = {
  canvas: '#fafaf9',
  surface: '#ffffff',
  'surface-2': '#f5f3f1',
  raised: '#ffffff',
  'raised-hover': '#faf7f4',
  glass: '#ffffff',
  sunken: 'rgba(12, 10, 9, 0.05)',
  border: '#e2ded9',
  'border-strong': '#cfc9c2',
  edge: '#cfc9c2',
  'glass-edge': 'rgba(10, 10, 10, 0.08)',
  text: '#0c0a09',
  'text-strong': '#0c0a09',
  muted: '#44403c',
  faint: '#57534e',
  accent: '#ff4d00',
  'accent-hover': '#e64500',
  'accent-light': '#ff8c42',
  'accent-ink': '#0a0a0a',
  'accent-fill': '#c2410c',
  'accent-fill-hover': '#9a3412',
  'on-accent': '#ffffff',
  'accent-text': '#a8360a',
  ember: '#ffe4d6',
  glow: '#8b5cf6',
  teal: '#14b8a6',
  danger: '#b91c1c',
  success: '#166534',
  info: '#1d4ed8',
  warning: '#8a4b05',
  'focus-ring': '#c2410c',
  'hl-from': '#e64500',
  'hl-to': '#c2410c',
  'header-glass': 'rgba(255, 255, 255, 0.94)',
  scrim: 'rgba(10, 10, 10, 0.55)',
  'light-a': 'rgba(255, 140, 66, 0.25)',
  'light-b': 'rgba(139, 92, 246, 0.115)',
  'light-c': 'rgba(255, 228, 214, 0.9)',
  'lights-strength': '0.66',
  halo: 'rgba(255, 140, 66, 0.28)',
  'halo-soft': 'rgba(255, 140, 66, 0.115)',
  'shadow-glass': '0 0 0 1px var(--ha-border-strong), 0 1px 2px rgba(12, 10, 9, 0.06), 0 8px 24px -12px rgba(12, 10, 9, 0.12)',
  'shadow-raised': '0 0 0 1px var(--ha-border-strong), 0 1px 2px rgba(12, 10, 9, 0.06), 0 8px 24px -12px rgba(12, 10, 9, 0.12)',
  'shadow-accent': '0 1px 2px rgba(12, 10, 9, 0.1), 0 8px 20px -10px rgba(194, 65, 12, 0.6)',
  'shadow-overlay': '0 0 0 1px var(--ha-border-strong), 0 40px 100px -30px rgba(12, 10, 9, 0.35)',
  'code-bg': '#f5f3f1',
  'code-text': '#1c1917',
  'code-comment': '#57534e',
  'code-keyword': '#b7380a',
  'code-string': '#3f6212',
  'code-function': '#7c3aed',
  'code-number': '#9a3412',
  'code-constant': '#0e7490',
  'code-punct': '#57534e',
};

const haloraDark = {
  canvas: '#0a0a0a',
  surface: '#111111',
  'surface-2': '#161210',
  raised: 'rgba(255, 255, 255, 0.07)',
  'raised-hover': 'rgba(255, 255, 255, 0.12)',
  glass: 'rgba(255, 255, 255, 0.045)',
  sunken: 'rgba(0, 0, 0, 0.35)',
  border: '#262626',
  'border-strong': '#333338',
  edge: 'rgba(255, 255, 255, 0.12)',
  'glass-edge': 'rgba(255, 255, 255, 0.08)',
  text: '#fafafa',
  'text-strong': '#fafafa',
  muted: '#b8b8b8',
  faint: '#9a9a9a',
  accent: '#ff4d00',
  'accent-hover': '#ff6a26',
  'accent-light': '#ff8c42',
  'accent-ink': '#0a0a0a',
  'accent-fill': '#c2410c',
  'accent-fill-hover': '#9a3412',
  'on-accent': '#ffffff',
  'accent-text': '#ff8c42',
  ember: '#3b0a02',
  glow: '#8b5cf6',
  teal: '#14b8a6',
  danger: '#f87171',
  success: '#4ade80',
  info: '#7db3ff',
  warning: '#fbbf24',
  'focus-ring': '#ff8c42',
  'hl-from': '#ff8c42',
  'hl-to': '#ff4d00',
  'header-glass': 'rgba(17, 17, 17, 0.85)',
  scrim: 'rgba(10, 10, 10, 0.66)',
  'light-a': 'rgba(255, 77, 0, 0.23)',
  'light-b': 'rgba(139, 92, 246, 0.135)',
  'light-c': 'rgba(59, 10, 2, 0.5)',
  'lights-strength': '0.62',
  halo: 'rgba(255, 77, 0, 0.215)',
  'halo-soft': 'rgba(255, 77, 0, 0.09)',
  'shadow-glass': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.12), 0 18px 40px -24px rgba(0, 0, 0, 0.7)',
  'shadow-raised': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.09), 0 18px 40px -24px rgba(0, 0, 0, 0.7)',
  'shadow-accent': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 6px 16px -8px rgba(194, 65, 12, 0.7)',
  'shadow-overlay': '0 0 0 1px var(--ha-border-strong), 0 40px 100px -30px rgba(0, 0, 0, 0.6)',
  'code-bg': '#161210',
  'code-text': '#f5f5f4',
  'code-comment': '#a3a3a3',
  'code-keyword': '#ff8c42',
  'code-string': '#a3e08f',
  'code-function': '#c4b5fd',
  'code-number': '#fdba74',
  'code-constant': '#67e8f9',
  'code-punct': '#a8a29e',
};

/** Derive a brand theme from the Halora default. Only list what differs. */
const derive = (base, overrides) => ({ ...base, ...overrides });

const FONT_SANS = "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const FONT_DISPLAY = "'Saira Condensed', 'Inter', system-ui, sans-serif";

// Ocean: blue fills with white content, cool neutrals.
const oceanLight = derive(haloraLight, {
  canvas: '#f8fafc', 'surface-2': '#f1f5f9', 'raised-hover': '#f4f8fd',
  sunken: 'rgba(15, 23, 42, 0.05)', border: '#e2e8f0', 'border-strong': '#cbd5e1', edge: '#cbd5e1',
  text: '#0b1220', 'text-strong': '#0b1220', muted: '#334155', faint: '#475569',
  accent: '#2563eb', 'accent-hover': '#1d4ed8', 'accent-light': '#60a5fa', 'accent-ink': '#0b1220',
  'accent-fill': '#1d4ed8', 'accent-fill-hover': '#1e40af', 'on-accent': '#ffffff', 'accent-text': '#1d4ed8',
  ember: '#dbeafe', glow: '#06b6d4', 'focus-ring': '#1d4ed8', 'hl-from': '#2563eb', 'hl-to': '#1e40af',
  'light-a': 'rgba(96, 165, 250, 0.27)', 'light-b': 'rgba(6, 182, 212, 0.129)', 'light-c': 'rgba(219, 234, 254, 0.9)',
  halo: 'rgba(96, 165, 250, 0.3)', 'halo-soft': 'rgba(96, 165, 250, 0.12)',
  'shadow-accent': '0 1px 2px rgba(11, 18, 32, 0.1), 0 8px 20px -10px rgba(29, 78, 216, 0.6)',
  'code-bg': '#f1f5f9', 'code-text': '#0f172a', 'code-comment': '#475569', 'code-keyword': '#1d4ed8', 'code-string': '#0f6a4a',
  'code-function': '#6d28d9', 'code-number': '#9a3412', 'code-constant': '#0e7490', 'code-punct': '#475569',
});
const oceanDark = derive(haloraDark, {
  canvas: '#080b12', surface: '#0e131c', 'surface-2': '#101826', sunken: 'rgba(0, 0, 0, 0.35)',
  border: '#1e2633', 'border-strong': '#2c3647',
  text: '#f8fafc', 'text-strong': '#f8fafc', muted: '#b6c2d4', faint: '#94a3b8',
  accent: '#3b82f6', 'accent-hover': '#60a5fa', 'accent-light': '#60a5fa', 'accent-ink': '#0b1220',
  'accent-fill': '#1d4ed8', 'accent-fill-hover': '#1e40af', 'on-accent': '#ffffff', 'accent-text': '#8db8ff',
  ember: '#0a1a3b', glow: '#06b6d4', 'focus-ring': '#93c5fd', 'hl-from': '#93c5fd', 'hl-to': '#60a5fa',
  'light-a': 'rgba(59, 130, 246, 0.238)', 'light-b': 'rgba(6, 182, 212, 0.135)', 'light-c': 'rgba(10, 26, 59, 0.5)',
  halo: 'rgba(59, 130, 246, 0.25)', 'halo-soft': 'rgba(59, 130, 246, 0.096)',
  'shadow-accent': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 6px 16px -8px rgba(29, 78, 216, 0.7)',
  'code-bg': '#101826', 'code-text': '#f1f5f9', 'code-comment': '#9aa8bd', 'code-keyword': '#8db8ff', 'code-string': '#86efac',
  'code-function': '#c4b5fd', 'code-number': '#fdba74', 'code-constant': '#67e8f9', 'code-punct': '#a3b1c6',
});

// Forest: lime-like fills with DARK ink on accent, which proves --ha-on-accent can be dark.
const forestLight = derive(haloraLight, {
  canvas: '#f6f8f3', 'surface-2': '#eef2e8', 'raised-hover': '#f8faf4',
  sunken: 'rgba(20, 30, 12, 0.05)', border: '#dfe5d6', 'border-strong': '#c9d2bc', edge: '#c9d2bc',
  text: '#10170a', 'text-strong': '#10170a', muted: '#3d4733', faint: '#515b46',
  accent: '#84cc16', 'accent-hover': '#76b813', 'accent-light': '#a3e635', 'accent-ink': '#0f1a05',
  'accent-fill': '#84cc16', 'accent-fill-hover': '#76b813', 'on-accent': '#0f1a05', 'accent-text': '#3f6212',
  ember: '#ecfccb', glow: '#14b8a6', success: '#3f6212', 'focus-ring': '#4d7c0f', 'hl-from': '#4d7c0f', 'hl-to': '#3f6212',
  'light-a': 'rgba(163, 230, 53, 0.225)', 'light-b': 'rgba(20, 184, 166, 0.114)', 'light-c': 'rgba(236, 252, 203, 0.9)',
  halo: 'rgba(132, 204, 22, 0.323)', 'halo-soft': 'rgba(132, 204, 22, 0.12)',
  'shadow-accent': '0 1px 2px rgba(16, 23, 10, 0.1), 0 8px 20px -10px rgba(101, 163, 13, 0.6)',
  'code-bg': '#eef2e8', 'code-text': '#18210f', 'code-comment': '#515b46', 'code-keyword': '#3f6212', 'code-string': '#8a3d0a',
  'code-function': '#5b3fd0', 'code-number': '#9a3412', 'code-constant': '#0e7490', 'code-punct': '#515b46',
});
const forestDark = derive(haloraDark, {
  canvas: '#070a06', surface: '#0d120b', 'surface-2': '#111810', sunken: 'rgba(0, 0, 0, 0.35)',
  border: '#1f2a1a', 'border-strong': '#2f3d28',
  text: '#f4f8ee', 'text-strong': '#f4f8ee', muted: '#b9c4ac', faint: '#98a38b',
  accent: '#a3e635', 'accent-hover': '#bef264', 'accent-light': '#bef264', 'accent-ink': '#0f1a05',
  'accent-fill': '#a3e635', 'accent-fill-hover': '#bef264', 'on-accent': '#0f1a05', 'accent-text': '#a3e635',
  ember: '#16210c', glow: '#14b8a6', 'focus-ring': '#bef264', 'hl-from': '#bef264', 'hl-to': '#a3e635',
  'light-a': 'rgba(163, 230, 53, 0.182)', 'light-b': 'rgba(20, 184, 166, 0.12)', 'light-c': 'rgba(22, 33, 12, 0.5)',
  halo: 'rgba(163, 230, 53, 0.21)', 'halo-soft': 'rgba(163, 230, 53, 0.084)',
  'shadow-accent': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.4), 0 6px 16px -8px rgba(163, 230, 53, 0.5)',
  'code-bg': '#111810', 'code-text': '#f4f8ee', 'code-comment': '#9aa58d', 'code-keyword': '#bef264', 'code-string': '#ffd48a',
  'code-function': '#c4b5fd', 'code-number': '#fdba74', 'code-constant': '#67e8f9', 'code-punct': '#a9b49c',
});

// Mono: grayscale. The primary button is near-black in light and near-white in dark.
const monoLight = derive(haloraLight, {
  canvas: '#fafafa', 'surface-2': '#f4f4f5', 'raised-hover': '#f7f7f8',
  sunken: 'rgba(10, 10, 10, 0.05)', border: '#e4e4e7', 'border-strong': '#d0d0d5', edge: '#d0d0d5',
  text: '#0a0a0a', 'text-strong': '#0a0a0a', muted: '#3f3f46', faint: '#52525b',
  accent: '#52525b', 'accent-hover': '#3f3f46', 'accent-light': '#a1a1aa', 'accent-ink': '#0a0a0a',
  'accent-fill': '#18181b', 'accent-fill-hover': '#3f3f46', 'on-accent': '#ffffff', 'accent-text': '#18181b',
  ember: '#e4e4e7', glow: '#71717a', teal: '#52525b', 'focus-ring': '#18181b', 'hl-from': '#52525b', 'hl-to': '#18181b',
  'light-a': 'rgba(113, 113, 122, 0.18)', 'light-b': 'rgba(113, 113, 122, 0.1)', 'light-c': 'rgba(228, 228, 231, 0.9)',
  halo: 'rgba(113, 113, 122, 0.236)', 'halo-soft': 'rgba(113, 113, 122, 0.096)',
  'shadow-accent': '0 1px 2px rgba(10, 10, 10, 0.12), 0 8px 20px -10px rgba(10, 10, 10, 0.5)',
  'code-bg': '#f4f4f5', 'code-text': '#18181b', 'code-comment': '#52525b', 'code-keyword': '#18181b', 'code-string': '#3f3f46',
  'code-function': '#27272a', 'code-number': '#3f3f46', 'code-constant': '#52525b', 'code-punct': '#52525b',
});
const monoDark = derive(haloraDark, {
  canvas: '#09090b', surface: '#111113', 'surface-2': '#18181b', sunken: 'rgba(0, 0, 0, 0.35)',
  border: '#27272a', 'border-strong': '#3a3a40',
  text: '#fafafa', 'text-strong': '#fafafa', muted: '#b4b4bb', faint: '#9a9aa2',
  accent: '#d4d4d8', 'accent-hover': '#e4e4e7', 'accent-light': '#a1a1aa', 'accent-ink': '#0a0a0a',
  'accent-fill': '#fafafa', 'accent-fill-hover': '#d4d4d8', 'on-accent': '#09090b', 'accent-text': '#e4e4e7',
  ember: '#27272a', glow: '#a1a1aa', teal: '#a1a1aa', 'focus-ring': '#fafafa', 'hl-from': '#fafafa', 'hl-to': '#a1a1aa',
  'light-a': 'rgba(255, 255, 255, 0.098)', 'light-b': 'rgba(255, 255, 255, 0.06)', 'light-c': 'rgba(255, 255, 255, 0.03)',
  halo: 'rgba(255, 255, 255, 0.125)', 'halo-soft': 'rgba(255, 255, 255, 0.048)',
  'shadow-accent': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.6), 0 6px 16px -8px rgba(255, 255, 255, 0.25)',
  'code-bg': '#18181b', 'code-text': '#fafafa', 'code-comment': '#a1a1aa', 'code-keyword': '#fafafa', 'code-string': '#d4d4d8',
  'code-function': '#e4e4e7', 'code-number': '#d4d4d8', 'code-constant': '#c4c4cc', 'code-punct': '#a1a1aa',
});

const fonts = { sans: FONT_SANS, mono: FONT_MONO, display: FONT_DISPLAY };

export const brands = {
  halora: {
    id: 'halora',
    name: 'Halora',
    description: 'The default: near-black and warm white, deep orange fills with white content.',
    fonts,
    themes: { light: haloraLight, dark: haloraDark },
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    description: 'Example theme: blue fills with white content and cool neutrals.',
    fonts,
    themes: { light: oceanLight, dark: oceanDark },
  },
  forest: {
    id: 'forest',
    name: 'Forest',
    description: 'Example theme: lime green fills with dark ink on accent, in both themes.',
    fonts,
    themes: { light: forestLight, dark: forestDark },
  },
  mono: {
    id: 'mono',
    name: 'Mono',
    description: 'Example theme: grayscale, with an inverted primary button.',
    fonts,
    themes: { light: monoLight, dark: monoDark },
  },
};

export const DEFAULT_BRAND = 'halora';

/** Flatten `structure` to `{ 'text-display': '...' }`. Category names are the prefix, except for a few that read better bare. */
export function flattenStructure() {
  const out = {};
  for (const [cat, entries] of Object.entries(structure)) {
    for (const [key, value] of Object.entries(entries)) {
      let name;
      if (cat === 'space' && (key === 'gutter' || key.startsWith('section') || key === 'anchor-pad')) name = key;
      else if (cat === 'motion') name = key;
      else if (cat === 'container' && key === 'page') name = 'container';
      else if (cat === 'container') name = key.includes('height') || key === 'tap-target' ? key : `container-${key}`;
      else if (cat === 'breakpoint') name = `bp-${key}`;
      else name = `${cat}-${key}`;
      out[name] = value;
    }
  }
  return out;
}

/** Font family tokens for a brand. */
export function fontTokens(brand) {
  return { 'font-sans': brand.fonts.sans, 'font-mono': brand.fonts.mono, 'font-display': brand.fonts.display };
}

export const colorNames = Object.keys(haloraLight);
