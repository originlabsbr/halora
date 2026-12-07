import { brands, structure } from '../../tokens/index.mjs';
import { contrast, over, parseColor } from '../../tokens/color.mjs';
import { callout, code, h2, h3, ic, p, table } from '../lib/ui.mjs';
import { esc } from '../lib/highlight.mjs';

const GROUPS = [
  ['Surfaces', ['canvas', 'surface', 'surface-2', 'raised', 'raised-hover', 'glass', 'sunken', 'header-glass']],
  ['Lines', ['border', 'border-strong', 'edge', 'glass-edge']],
  ['Text', ['text', 'text-strong', 'muted', 'faint']],
  ['Accent', ['accent-fill', 'accent-fill-hover', 'on-accent', 'accent-text', 'accent', 'accent-hover', 'accent-light', 'accent-ink']],
  ['Signals and ambient', ['danger', 'success', 'info', 'warning', 'focus-ring', 'ember', 'glow', 'teal']],
];
// token -> background it is judged against, minimum ratio. Tokens not listed show no ratio.
const JUDGED = {
  text: ['canvas', 4.5], 'text-strong': ['canvas', 4.5], muted: ['canvas', 4.5], faint: ['canvas', 4.5],
  'accent-text': ['canvas', 4.5], 'on-accent': ['accent-fill', 4.5], danger: ['canvas', 4.5], success: ['canvas', 4.5], info: ['canvas', 4.5], warning: ['canvas', 4.5], 'focus-ring': ['canvas', 3],
};
const swatchTitle = { 'accent-fill': 'Fills with on-accent content', 'on-accent': 'Content on accent-fill', accent: 'Decoration only', 'accent-light': 'Decoration only', 'accent-hover': 'Decoration only', 'accent-ink': 'Legacy: text on the saturated accent' };

function panel(brand, mode) {
  const theme = brand.themes[mode];
  const canvas = parseColor(theme.canvas);
  const rows = GROUPS.map(([title, names]) => {
    const items = names
      .map((n) => {
        const j = JUDGED[n];
        let ratio = '';
        if (j) {
          const bg = n === 'on-accent' ? over(parseColor(theme[j[0]]), canvas) : over(parseColor(theme[j[0]]), canvas);
          const r = contrast(parseColor(theme[n]), bg);
          ratio = `<span class="tk-ratio" data-fg="${n}" data-bg="${j[0]}" data-min="${j[1]}" data-pass="${r >= j[1]}" title="${n} on ${j[0]}">${r.toFixed(2)}:1</span>`;
        }
        const sub = swatchTitle[n] ? `<small>${esc(swatchTitle[n])}</small>` : '';
        return `<div class="tk-row"><span class="tk-swatch" aria-hidden="true"><i style="--sw:${theme[n]}"></i></span><span class="tk-name"><code>--ha-${n}</code><small data-value-of="${n}">${esc(theme[n])}</small>${sub}</span>${ratio}</div>`;
      })
      .join('');
    return `<h5>${title}</h5>${items}`;
  }).join('');
  return `<div class="tk-panel ha-scope" data-tk-scope data-theme="${mode}" data-brand="${brand.id}" role="group" aria-label="${brand.name} ${mode}"><h4>${brand.name}, ${mode}</h4>${rows}</div>`;
}

const scale = () => {
  const t = structure.text;
  const names = { display: 'Display', h1: 'Heading 1', h2: 'Heading 2', h3: 'Heading 3', lede: 'Lede', body: 'Body', small: 'Small', caption: 'Caption' };
  return Object.keys(t)
    .map((k) => `<div class="tk-type"><span class="tk-type__meta">--ha-text-${k}: ${esc(t[k])}${structure.leading[k] ? ` / ${structure.leading[k]}` : ''}${structure.tracking[k] ? ` / ${structure.tracking[k]}` : ''}</span><span class="tk-type__sample" style="font-size:var(--ha-text-${k});line-height:var(--ha-leading-${k}, 1.2);${structure.tracking[k] ? `letter-spacing:var(--ha-tracking-${k});` : ''}${k === 'display' || k.startsWith('h') ? '' : 'font-weight:400;'}">${names[k]}: Light, glass, motion</span></div>`)
    .join('');
};

export function tokensPage(ctx) {
  const spacing = Object.entries(structure.space).filter(([k]) => /^\d+$/.test(k) && k !== '0');
  const px = (rem) => parseFloat(rem) * 16;
  return {
    key: 'tokens',
    title: 'Tokens',
    description: 'Every Halora token: colors for both themes and every shipped brand with live contrast ratios, type scale, spacing, radius, shadows, motion, z-index, breakpoints, and containers.',
    lede: 'Semantic names, one source of truth. Every value below is read from the live CSS custom properties.',
    keywords: 'colors typography spacing radius shadow motion z-index breakpoints container css variables json',
    source: 'tokens/index.mjs',
    body: [
      h2('How tokens work'),
      p(`Tokens are CSS custom properties prefixed ${ic('--ha-')}. Structure tokens (type, space, radius, motion, z-index, breakpoints, containers) are the same for every brand. Color tokens come in a set per brand and theme. The same values are in ${ic('tokens.json')} and typed in ${ic('tokens.d.ts')}.`),
      code('css', `
.card {
  background: var(--ha-surface);
  color: var(--ha-text);
  border-radius: var(--ha-radius-card);
  box-shadow: var(--ha-shadow-raised);
  transition: translate var(--ha-dur-slow) var(--ha-ease);
}`),
      h2('Color'),
      p('Each panel is a live scope with its own theme and brand. The ratios are computed in your browser from the resolved values, using the same function the test suite uses. A ratio judges a token against the page canvas, or for <code class="ha-inline-code">on-accent</code>, against the fill.'),
      callout('note', `<p><strong>Fills and decoration.</strong> Filled elements use <code class="ha-inline-code">accent-fill</code> with <code class="ha-inline-code">on-accent</code> content, which may be white (Halora, Ocean) or dark ink (Forest, Mono dark). The saturated <code class="ha-inline-code">accent</code> and <code class="ha-inline-code">accent-light</code> stay decorative: glows, gradients, rings, small dots, and the logo.</p>`),
      ...Object.values(brands).flatMap((b) => [h3(`${b.name} brand`), `<div class="tk-grid">${panel(b, 'light')}${panel(b, 'dark')}</div>`]),
      h2('Typography'),
      p(`Fonts are ${ic('--ha-font-sans')}, ${ic('--ha-font-mono')}, and ${ic('--ha-font-display')}. The scale uses ${ic('clamp()')}, so sizes step down on phones. Body copy is 16px, labels are 13px or more at weight 500, and the display and headings use weight 500 with negative tracking.`),
      `<div class="tk-panel" style="margin-block:1rem">${scale()}</div>`,
      table(['Token', 'Value'], [['font-weight-regular', '400'], ['font-weight-medium', '500'], ['font-weight-semibold', '600'], ['leading-prose', structure.leading.prose], ['tracking-label', structure.tracking.label], ['tracking-mono', structure.tracking.mono]]),
      h2('Spacing'),
      `<div class="tk-panel"><div class="tk-bars">${spacing.map(([k, v]) => `<div class="tk-bar"><span>space-${k}</span><i style="width:${Math.min(px(v), 360)}px"></i><span class="ha-visually-hidden">${v}</span></div>`).join('')}</div></div>`,
      table(['Token', 'Value', 'Use'], [['space-1 to space-10', '0.25rem to 8rem', 'Gaps and padding'], ['gutter', structure.space.gutter, 'Page side padding'], ['section', structure.space.section, 'Gap between landing sections'], ['section-tight', structure.space['section-tight'], 'Footer margin, compact pages']], { mono: [0] }),
      h2('Radius'),
      `<div class="tk-boxes">${Object.entries(structure.radius).map(([k, v]) => `<div class="tk-box" style="border-radius:var(--ha-radius-${k})">${k}<br>${v}</div>`).join('')}</div>`,
      h2('Shadows'),
      p('Shadows change with the theme and brand. Dark glass uses an inset highlight and a one pixel ring. Light surfaces are solid with a visible edge and a soft drop.'),
      `<div class="tk-boxes" style="padding:24px;border-radius:24px;background:var(--ha-canvas);box-shadow:0 0 0 1px var(--ha-border)">${['glass', 'raised', 'accent', 'overlay'].map((k) => `<div class="tk-shadow" style="box-shadow:var(--ha-shadow-${k});${k === 'accent' ? 'background:var(--ha-accent-fill);color:var(--ha-on-accent)' : ''}">shadow-${k}</div>`).join('')}</div>`,
      h2('Motion'),
      p('Hover or focus a track to see the curve. All durations collapse to near zero under reduced motion or the pause switch.'),
      `<div class="tk-grid">${[['ease', structure.motion.ease], ['spring', structure.motion.spring]].map(([k, v]) => `<div><div class="tk-ease" tabindex="0" role="img" aria-label="${k} easing demo" style="--e:var(--ha-${k})"><i></i></div><p class="tk-type__meta" style="margin-top:6px">--ha-${k}: ${esc(v)}</p></div>`).join('')}</div>`,
      table(['Token', 'Value', 'Use'], [['dur-fast', structure.motion['dur-fast'], 'Color and background changes'], ['dur-base', structure.motion['dur-base'], 'Small layout moves'], ['dur-slow', structure.motion['dur-slow'], 'Header pill, hover lift, layout'], ['dur-reveal', structure.motion['dur-reveal'], 'Scroll reveal'], ['reveal-distance', structure.motion['reveal-distance'], 'Reveal translate, 24px or less'], ['stagger-max', structure.motion['stagger-max'], 'Longest reveal stagger']], { mono: [0] }),
      h2('Z-index'),
      table(['Token', 'Value', 'Layer'], Object.entries(structure.z).map(([k, v]) => [`z-${k}`, v, { lights: 'Page lights and particles', base: 'Content', sticky: 'Sticky elements', header: 'Header', drawer: 'Mobile navigation drawer', popover: 'Menus and tooltips', dialog: 'Dialogs', toast: 'Toasts', skip: 'Skip link' }[k]]), { mono: [0] }),
      h2('Breakpoints and containers'),
      p('Custom properties cannot be used inside media queries, so the breakpoints are documented values. Tailwind users get them as <code class="ha-inline-code">ha-sm</code> to <code class="ha-inline-code">ha-xl</code> screens.'),
      table(['Token', 'Value', 'Used for'], [['bp-sm', structure.breakpoint.sm, 'Button groups stack below this'], ['bp-md', structure.breakpoint.md, 'Header and dialog go to the phone layout'], ['bp-lg', structure.breakpoint.lg, 'Header navigation appears'], ['bp-xl', structure.breakpoint.xl, 'Page container width'], ['container', structure.container.page, 'Page container'], ['container-narrow', structure.container.narrow, 'Narrow column'], ['container-prose', structure.container.prose, 'Article measure'], ['container-pill', structure.container.pill, 'Scrolled header pill width'], ['header-height', structure.container['header-height'], 'Header bar'], ['header-height-mobile', structure.container['header-height-mobile'], 'Header bar on phones (64px maximum)'], ['tap-target', structure.container['tap-target'], 'Minimum touch target on phones']], { mono: [0] }),
    ].join('\n'),
  };
}
