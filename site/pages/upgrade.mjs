import { callout, code, h2, h3, ol, p, table, ul } from '../lib/ui.mjs';

const CDN = (v) => `https://designsystem.lab.mateuseap.com/cdn/halora@${v}`;
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

export function upgradePage(ctx) {
  return [
    {
      key: 'upgrading',
      title: 'Upgrading to 0.2',
      nav: 'Upgrading to 0.2',
      description: 'What changed in Halora 0.2: the default brand is now halora, the gabarito brand moved out of the package with a recipe to recreate it, and the upgrade steps for each kind of project.',
      lede: 'The 0.2 release is a small breaking change for anyone who used the origin or gabarito brands. Everything else is additive.',
      keywords: 'upgrade migrate 0.2 breaking changes origin gabarito brand rename changelog',
      source: 'site/pages/upgrade.mjs',
      body: [
        h2('Summary'),
        table(
          ['Change', 'Impact', 'What to do'],
          [
            ['The default brand is named halora', `${c('data-brand="origin"')} still works for one minor release. The values are unchanged.`, 'Replace origin with halora, or remove the attribute: the default needs none.'],
            ['brands/origin.css is deprecated', 'It still ships and still defines data-brand="origin", with the same values.', 'Stop importing it. It is removed in 0.3.'],
            ['The gabarito brand is removed', `${c('brands/gabarito.css')} and ${c('bundles/halora.gabarito.*')} no longer ship in 0.2.`, 'Create the brand in your own repo. The recipe is below.'],
            ['Example brands added', 'ocean, forest, and mono.', 'Optional.'],
            ['The Tailwind preset disables preflight', 'Tailwind\'s reset no longer overrides Halora\'s layered styles.', 'Import Halora\'s CSS. Restore preflight yourself if you need it.'],
            ['.ha-input has a 12px radius', 'Inputs were fully round in 0.1.', `Add ${c('ha-input--pill')} to keep the round look.`],
            ['The success color is darker in light theme', '#15803d became #166534 so soft badges pass AA.', 'None, unless you hard-coded the old value.'],
            ['New tokens: info, warning, popover z-index', 'Additive.', 'None.'],
          ],
          { mono: [] },
        ),
        h2('Fixes you get for free'),
        ul([
          'The theme toggle shows one icon, whether the icons are svg children or wrapped in spans.',
          '<code class="ha-inline-code">ha-card__text</code> is 16px, the body size.',
          'A header with a brand, a segmented language switch, and a theme toggle fits at 320px.',
          'Page lights and glows use eased gradients, so the faint banding rings are gone.',
          'Package subpaths type-check with <code class="ha-inline-code">moduleResolution: node</code>, and <code class="ha-inline-code">import "@originlabsbr/halora/css"</code> type-checks.',
          'Prism token colors apply inside <code class="ha-inline-code">.ha-prose</code> with no extra class.',
        ]),
        h2('Recreate the Gabarito brand locally'),
        p('The Gabarito brand was a product brand, so it now lives with the product. Create a file in your project, for example <code class="ha-inline-code">src/styles/gabarito-brand.css</code>, from the template, and set the values that made it Gabarito. The Forest example is the closest starting point: bright lime fill, dark ink, and a violet glow.'),
        ol([
          `Download ${`<a href="${CDN(ctx.version)}/brand-template.css">brand-template.css</a>`} and rename the brand id to ${c('gabarito')}.`,
          'Set the dark theme values below, then the light theme values. Copy the rest from the template.',
          `Run ${c('npx halora-check-brand ./src/styles/gabarito-brand.css')}. Every line should be ok.`,
          `Load it after Halora and keep ${c('data-brand="gabarito"')} on the root element.`,
        ]),
        table(
          ['Token', 'Dark', 'Light'],
          [
            ['canvas', '#060608', '#f4f6f1'],
            ['surface', 'rgba(20, 20, 24, 0.42)', 'rgba(255, 255, 255, 0.66)'],
            ['surface-2', '#101014', '#ebeee6'],
            ['text, text-strong', '#ececf1, #ffffff', '#1b1f17, #0a0d08'],
            ['muted, faint', '#9d9daa, #8a8a98', '#484e42, #5f655a'],
            ['accent, accent-fill', '#a8e05f', '#a8e05f'],
            ['accent-fill-hover', '#b9ea79', '#98d24a'],
            ['on-accent, accent-ink', '#101508', '#101508'],
            ['accent-text', '#a8e05f', '#3a6310'],
            ['focus-ring', '#a8e05f', '#4f8416'],
            ['glow', '#8b7cf6', '#7a68ee'],
            ['danger, success', '#ffa1a4, #a8e05f', '#b3232b, #3a6310'],
            ['font-sans, font-display', "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", 'same'],
          ],
          { mono: [0] },
        ),
        callout('tip', '<p>The 0.1 values for every token are in <a href="https://github.com/originlabsbr/halora/blob/v0.1.0/tokens/index.mjs">tokens/index.mjs at v0.1.0</a>. Copy the rest of the gabarito sets from there if you want an exact match.</p>'),
        code('css', `
/* src/styles/gabarito-brand.css */
@layer ha-tokens {
  [data-brand='gabarito'] {
    color-scheme: light;
    --ha-font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
    --ha-canvas: #f4f6f1;
    --ha-accent-fill: #a8e05f;
    --ha-on-accent: #101508;
    --ha-accent-text: #3a6310;
    /* ...every other token, from the template */
  }
  [data-brand='gabarito'][data-theme='dark'] {
    color-scheme: dark;
    --ha-canvas: #060608;
    --ha-accent-text: #a8e05f;
    /* ... */
  }
}`, { title: 'gabarito-brand.css (excerpt)' }),
        h2('Upgrade steps by kind of project'),
        h3('React with Create React App and Tailwind'),
        ol([
          `Install 0.2.0 and keep ${c("import '@originlabsbr/halora/css'")} first in your entry file.`,
          `Rename ${c('data-brand="origin"')} to ${c('halora')} or remove it. Stop importing ${c('brands/origin.css')}.`,
          `The preset now sets ${c('corePlugins.preflight: false')}. Halora's CSS is the reset. Check buttons and form controls: they should look correct now, because Halora's layered rules are no longer overridden.`,
          `If Jest fails on subpath imports or CSS, add the ${c('moduleNameMapper')} and ${c('transformIgnorePatterns')} from <a href="/docs/installation/">Installation</a>.`,
          `Type-check the project. ${c('moduleResolution: node')} now finds ${c('@originlabsbr/halora/theme')} and the CSS entry points.`,
        ]),
        h3('Gatsby'),
        ol([
          `Install 0.2.0 and update the import in ${c('gatsby-browser.js')} if it points at ${c('brands/origin.css')}: remove that line.`,
          `Replace ${c('data-brand="origin"')} if you set it in ${c('gatsby-ssr.js')}.`,
          `Prism token colors now work inside ${c('.ha-prose')} without an extra class. Remove any local copy of those rules.`,
        ]),
        h3('Vite and React'),
        ol([
          `Install 0.2.0. Replace ${c("import '@originlabsbr/halora/brands/origin.css'")} with nothing: the default is already in ${c('halora.css')}.`,
          'Keep your theme storage key. <code class="ha-inline-code">initTheme({ storageKey })</code> is unchanged.',
          `Replace local copies of the missing pieces with the new classes: ${c('ha-stat--compact')}, ${c('ha-card-grid--center')}, ${c('ha-brand--mono')}, ${c('ha-button--collapse-sm')}.`,
        ]),
        h3('Static site on the CDN, with SRI'),
        p(`The 0.1.0 files stay at ${c(`${CDN('0.1.0')}/`)} exactly as before, so a page that pins 0.1.0 with an <code class="ha-inline-code">integrity</code> attribute keeps working. To move to 0.2.0, change the version in the URL and generate a new hash.`),
        code('bash', `
curl -s ${CDN('0.2.0')}/halora.min.css | openssl dgst -sha384 -binary | openssl base64 -A`),
        code('html', `
<link rel="stylesheet" href="${CDN('0.2.0')}/halora.min.css" integrity="sha384-..." crossorigin="anonymous">
<script src="${CDN('0.2.0')}/halora.iife.js" integrity="sha384-..." crossorigin="anonymous" defer></script>`),
        h3('A product with its own brand'),
        ol([
          'Create the brand file from the template, as shown above.',
          `Run ${c('npx halora-check-brand')} on it and fix any failing line. The checker is stricter than 0.1 about tokens left out of a theme.`,
          'Load it after Halora. Remove any import of a removed Halora brand file.',
        ]),
        h2('Deprecations'),
        p(`${c('brands/origin.css')} and ${c('data-brand="origin"')} are deprecated and will be removed in 0.3. They resolve to the Halora defaults.`),
      ].join('\n'),
    },
  ];
}
