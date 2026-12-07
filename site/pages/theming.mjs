import { callout, code, demo, h2, h3, ic, ol, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';
import { brandTemplate } from '../../scripts/lib.mjs';

const CDN = (v) => `https://designsystem.lab.mateuseap.com/cdn/halora@${v}`;
const SRC = 'site/pages/theming.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

// A tiny sample interface, shown once per brand and theme.
const sample = (brand, theme) => `<div class="ha-scope dm-brandcard" data-brand="${brand}" data-theme="${theme}"><span class="dm-brandcard__name">${brand} ${theme}</span><div class="ha-cluster"><span class="ha-button ha-button--primary ha-button--sm" aria-hidden="true">Primary</span><span class="ha-button ha-button--secondary ha-button--sm" aria-hidden="true">Secondary</span></div><p class="ha-small">Body text with an <span class="ha-link" style="text-decoration:underline">accent link</span>.</p><div class="ha-cluster"><span class="ha-badge ha-badge--soft">Soft</span><span class="ha-badge ha-badge--solid">Solid</span><span class="ha-tag">tag</span></div></div>`;

export function themingPage(ctx) {
  const v = ctx.version;
  const template = brandTemplate('acme');
  return [
    {
      key: 'theming',
      title: 'Theming and brands',
      nav: 'Theming and brands',
      description: 'The Halora theme contract, storage keys, the pre-paint snippet, the shipped example brands, and a step by step recipe with a template file to make your own brand.',
      lede: 'One theme contract for every site, and brands that change values without touching components.',
      keywords: 'dark mode light localStorage data-theme data-brand brand create template contrast ocean forest mono custom',
      source: SRC,
      body: [
        h2('The theme contract'),
        p('The theme lives in <code class="ha-inline-code">data-theme="light"</code> or <code class="ha-inline-code">data-theme="dark"</code> on the <code class="ha-inline-code">&lt;html&gt;</code> element. It resolves in this order:'),
        ol(['The stored choice in <code class="ha-inline-code">localStorage</code>, if it is exactly "light" or "dark".', 'The <code class="ha-inline-code">prefers-color-scheme</code> media query.', 'Light.']),
        p('A tiny inline script in the head sets the attribute before first paint, wrapped in <code class="ha-inline-code">try/catch</code> so blocked storage never breaks the page. Without JavaScript, the stylesheet still follows <code class="ha-inline-code">prefers-color-scheme</code> when no attribute is present.'),
        code('html', `
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#fafaf9" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)">`),
        h3('Storage keys'),
        p('The storage key is configurable in both the pre-paint script and the behavior, so you can keep the key your site already uses and the visitors keep their saved choice.'),
        table(
          ['Where', 'Storage key'],
          [
            ['Default', 'theme'],
            ['An app with several products on one domain', 'acme-theme'],
            ['This documentation site', 'halora-theme'],
          ],
          { mono: [] },
        ),
        code('js', `
import { initTheme, themeInitScript } from '@originlabsbr/halora/theme';

// server or build step: generate the head snippet for your own key
const snippet = themeInitScript({ storageKey: 'acme-theme' });

// browser: wire the toggle buttons and keep the key
initTheme({ storageKey: 'acme-theme' });`),
        h3('A toggle button'),
        demo(`
<button type="button" class="ha-icon-button ha-theme-toggle" data-ha-theme-toggle aria-label="Switch theme">
  <span class="ha-theme-toggle__sun">${icons.sun}</span>
  <span class="ha-theme-toggle__moon">${icons.moon}</span>
</button>`, { stage: 'doc-demo__stage--center', note: 'The label is set by <code class="ha-inline-code">initTheme</code> to name the action, for example "Switch to light theme". Only one icon is visible at a time.' }),
        h2('Shipped brands'),
        p(`The default brand is <strong>Halora</strong> and needs no attribute: near-black and warm white, with a deep orange fill and white content. Three small example themes show the API: <strong>Ocean</strong> (blue), <strong>Forest</strong> (lime green with <em>dark</em> ink on the accent) and <strong>Mono</strong> (grayscale, with an inverted primary button). Add ${ic('data-brand="ocean"')} to the root, or to any element, to switch. Use the Brand menu in the header to try them on this page.`),
        demo(
          `
<div class="dm-brandgrid">
${['halora', 'ocean', 'forest', 'mono'].map((b) => sample(b, 'light') + '\n' + sample(b, 'dark')).join('\n')}
</div>`,
          { stage: 'doc-demo__stage--grid', note: 'Every card is the same markup. Only the <code class="ha-inline-code">data-brand</code> and <code class="ha-inline-code">data-theme</code> attributes differ.' },
        ),
        demo(`
<html lang="en" data-theme="dark" data-brand="ocean">

<!-- or scope one subtree: set both attributes together -->
<section class="ha-scope" data-theme="light" data-brand="forest">...</section>`, { stage: 'doc-demo__stage--center', title: 'HTML' }),
        callout('note', '<p>Scoped elements need <strong>both</strong> <code class="ha-inline-code">data-theme</code> and <code class="ha-inline-code">data-brand</code>, because each attribute selects a complete token set. Add the <code class="ha-inline-code">ha-scope</code> class so the subtree also gets its own background, text color, and font.</p>'),
        table(
          ['Token', 'Halora dark', 'Ocean dark', 'Forest dark', 'Mono dark'],
          [
            ['canvas', '#0a0a0a', '#080b12', '#070a06', '#09090b'],
            ['accent-fill', '#c2410c', '#1d4ed8', '#a3e635', '#fafafa'],
            ['on-accent', '#ffffff', '#ffffff', '#0f1a05', '#09090b'],
            ['accent-text', '#ff8c42', '#8db8ff', '#a3e635', '#e4e4e7'],
          ],
        ),
        h2('Create your own brand'),
        p('A brand is a complete set of color tokens for both themes, plus font families. You do not need to fork Halora: a brand is one CSS file that you load after the Halora stylesheet.'),
        ol([
          `Copy the template below into <code class="ha-inline-code">acme.css</code>, or download <a href="${CDN(v)}/brand-template.css">brand-template.css</a>. It lists every color token in both themes, filled with the Halora defaults.`,
          'Rename <code class="ha-inline-code">acme</code> to your brand id everywhere in the file.',
          'Change the values. Start with <code class="ha-inline-code">canvas</code>, <code class="ha-inline-code">surface</code>, <code class="ha-inline-code">text</code>, the accent set (<code class="ha-inline-code">accent-fill</code>, <code class="ha-inline-code">on-accent</code>, <code class="ha-inline-code">accent-text</code>), and the fonts. Keep the other tokens, or tune them to match.',
          'Run the contrast checker: <code class="ha-inline-code">npx halora-check-brand ./acme.css</code>. Fix every line that says FAIL.',
          'Load the file after Halora and set <code class="ha-inline-code">data-brand="acme"</code> on <code class="ha-inline-code">&lt;html&gt;</code>.',
        ]),
        code('html', `
<link rel="stylesheet" href="${CDN(v)}/halora.min.css">
<link rel="stylesheet" href="/css/acme.css">

<html lang="en" data-brand="acme">`),
        h3('Which tokens matter'),
        table(
          ['Token', 'What it does', 'Rule'],
          [
            ['canvas, surface, surface-2, glass, raised', 'Page and card backgrounds.', 'Text, muted, and accent-text must reach 4.5:1 on each.'],
            ['text, text-strong, muted, faint', 'Copy at four weights of emphasis.', 'faint is for captions only. It still needs 4.5:1.'],
            ['accent-fill, accent-fill-hover, on-accent', 'Primary buttons, active pills, solid badges.', 'on-accent needs 4.5:1 on both fills. It may be dark (Forest) or light (Halora).'],
            ['accent-text', 'Links, eyebrows, stat numbers.', '4.5:1 on canvas, surface, surface-2, glass, and raised.'],
            ['accent, accent-light, ember, glow, halo, light-a, light-b, light-c', 'Glows, gradients, rings, dots.', 'Decoration only. Never use them for text.'],
            ['danger, success, info, warning', 'Status text, alerts, soft badges.', '4.5:1 on canvas and surface, and on a 6% tint of themselves.'],
            ['focus-ring', 'Keyboard focus outline.', '3:1 on canvas, surface, and surface-2.'],
            ['code-*', 'Syntax colors.', '4.5:1 on code-bg.'],
            ['font-sans, font-mono, font-display', 'Font families.', 'Halora does not load fonts. You do.'],
          ],
          { mono: [0] },
        ),
        h3('The template'),
        code('css', template, { title: 'acme.css' }),
        callout('warn', '<p>Define every token in both themes. A token that is missing from the dark block falls back to the page default, which is a light value, and the checker reports it. The last block repeats the dark values for visitors with no JavaScript and no stored choice.</p>'),
        h3('Check the contrast'),
        p('The checker is the same code that tests the shipped brands. It reads your file, fills in nothing you left out, and exits with code 1 when anything fails, so you can run it in CI.'),
        code('bash', `
npx halora-check-brand ./acme.css

# light theme
#   ok    16.12:1  (needs 4.5)  text text on canvas
#   ok     5.18:1  (needs 4.5)  text on-accent on accent-fill
#   FAIL   3.90:1  (needs 4.5)  text accent-text on glass
# ...
# 1 check(s) failed.`),
        h3('Recreating a product brand'),
        p('Say your product has a lime green identity with dark ink on its buttons and its own typeface. Start from the Forest example, which already works that way, and change what differs.'),
        code('css', `
@layer ha-tokens {
  [data-brand='acme'],
  [data-brand='acme'][data-theme='dark'] {
    --ha-font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
    --ha-accent-fill: #a8e05f;
    --ha-accent-fill-hover: #b9ea79;
    --ha-on-accent: #101508;   /* dark ink on a bright fill */
  }
  /* ...and the rest of the tokens from the template, in both themes */
}`, { title: 'acme.css (excerpt)' }),
        h2('Using a brand without an attribute'),
        p(`If a site only ever uses one brand, load a bundle. The values are the defaults, so no ${ic('data-brand')} attribute is needed.`),
        code('html', `<link rel="stylesheet" href="${CDN(v)}/bundles/halora.ocean.min.css">`),
        h2('For contributors'),
        p('To add a brand to Halora itself, add an entry to <code class="ha-inline-code">tokens/index.mjs</code> that spreads the default theme and overrides what differs, then run <code class="ha-inline-code">npm test</code>. The contrast gate runs over it automatically. See <a href="/docs/contributing/">Contributing</a>.'),
      ].join('\n'),
    },
  ];
}
