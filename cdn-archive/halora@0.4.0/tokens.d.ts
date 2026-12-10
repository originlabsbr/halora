// Generated. Token name types.
export type ColorToken = 'canvas' | 'surface' | 'surface-2' | 'raised' | 'raised-hover' | 'glass' | 'sunken' | 'border' | 'border-strong' | 'edge' | 'glass-edge' | 'text' | 'text-strong' | 'muted' | 'faint' | 'accent' | 'accent-hover' | 'accent-light' | 'accent-ink' | 'accent-fill' | 'accent-fill-hover' | 'on-accent' | 'accent-text' | 'ember' | 'glow' | 'teal' | 'danger' | 'success' | 'info' | 'warning' | 'focus-ring' | 'hl-from' | 'hl-to' | 'header-glass' | 'scrim' | 'light-a' | 'light-b' | 'light-c' | 'lights-strength' | 'halo' | 'halo-soft' | 'shadow-glass' | 'shadow-raised' | 'shadow-accent' | 'shadow-overlay' | 'code-bg' | 'code-text' | 'code-comment' | 'code-keyword' | 'code-string' | 'code-function' | 'code-number' | 'code-constant' | 'code-punct';
export type StructureToken = 'font-weight-regular' | 'font-weight-medium' | 'font-weight-semibold' | 'text-display' | 'text-h1' | 'text-h2' | 'text-h3' | 'text-lede' | 'text-body' | 'text-small' | 'text-caption' | 'leading-display' | 'leading-h1' | 'leading-h2' | 'leading-h3' | 'leading-lede' | 'leading-body' | 'leading-small' | 'leading-caption' | 'leading-prose' | 'tracking-display' | 'tracking-h1' | 'tracking-h2' | 'tracking-h3' | 'tracking-label' | 'tracking-mono' | 'space-0' | 'space-1' | 'space-2' | 'space-3' | 'space-4' | 'space-5' | 'space-6' | 'space-7' | 'space-8' | 'space-9' | 'space-10' | 'gutter' | 'section' | 'section-tight' | 'anchor-pad' | 'radius-sm' | 'radius-md' | 'radius-lg' | 'radius-card' | 'radius-pill' | 'ease' | 'spring' | 'dur-fast' | 'dur-base' | 'dur-slow' | 'dur-reveal' | 'reveal-distance' | 'stagger-max' | 'z-lights' | 'z-base' | 'z-sticky' | 'z-header' | 'z-drawer' | 'z-popover' | 'z-dialog' | 'z-toast' | 'z-skip' | 'bp-sm' | 'bp-md' | 'bp-lg' | 'bp-xl' | 'container' | 'container-narrow' | 'container-prose' | 'container-pill' | 'header-height' | 'header-height-mobile' | 'header-pill-height' | 'tap-target';
export type FontToken = 'font-sans' | 'font-mono' | 'font-display';
export type TokenName = ColorToken | StructureToken | FontToken;
export type BrandId = 'halora' | 'ocean' | 'forest' | 'mono';
export const tokens: {
  name: string;
  version: string;
  prefix: 'ha';
  structure: Record<string, Record<string, string>>;
  css: Record<string, string>;
  defaultBrand: BrandId;
  brands: Record<BrandId, { name: string; description: string; fonts: Record<'sans' | 'mono' | 'display', string>; themes: Record<'light' | 'dark', Record<ColorToken, string>> }>;
};
export function cssVar(name: TokenName): string;
