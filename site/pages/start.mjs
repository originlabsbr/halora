import { a11yList, callout, code, demo, doDont, h2, h3, ic, p, table, ul, ol } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';
import { URLS } from '../nav.mjs';

const CDN = (v) => `https://designsystem.lab.mateuseap.com/cdn/halora@${v}`;
const TAR = (v) => `https://github.com/originlabsbr/halora/releases/download/v${v}/originlabsbr-halora-${v}.tgz`;

export function startPages(ctx) {
  const v = ctx.version;
  return [
    {
      key: 'introduction',
      title: 'Introduction',
      description: 'What Halora is, who it is for, and how its tokens, CSS components, and behaviors fit together. Framework agnostic, tiny, and WCAG AA by test.',
      lede: 'Halora is a design system for the web: tokens, glass CSS components, and small accessible behaviors that work in any stack.',
      keywords: 'overview about start principles',
      source: 'site/pages/start.mjs',
      body: [
        h2('Why Halora'),
        p('Halora gives a product a calm, polished look without a framework. The default is a near-black and warm-white palette, a deep orange accent with white content, glass surfaces, soft page lights, and motion that respects the visitor. It is plain CSS and small JavaScript, so it works in a static page, a React app, a Gatsby blog, or anything else.'),
        p('Install it, import one stylesheet, and you have the tokens, the base styles, and every component. Swap one attribute to change the brand, or write a small file to make your own.'),
        h2('Three layers'),
        table(
          ['Layer', 'What you get', 'Needs JavaScript'],
          [
            ['Tokens', `CSS custom properties prefixed ${ic('--ha-')}, <code class="ha-inline-code">tokens.json</code>, TypeScript names, and a Tailwind preset. Light and dark, plus example brands: Ocean, Forest, and Mono.`, 'No'],
            ['Base and components', `A reset, typography, focus ring, and classes prefixed ${ic('ha-')}: forms, feedback, navigation, data display, media frame, layout helpers, and marketing blocks.`, 'No'],
            ['Behaviors', 'Theme, scroll reveal, header scroll state, pause-motion switch, dialogs, tabs, menus, tooltips, toasts, and optional particles.', `Yes, about ${(ctx.sizes.js / 1024).toFixed(0)} kB gzipped for all of it`],
          ],
          { mono: [] },
        ),
        p('Each layer works without the next. A page with only the stylesheet and a <code class="ha-inline-code">data-theme</code> attribute is fully themed.'),
        h2('Principles'),
        a11yList([
          '<strong>Accessible by default.</strong> Every text and background pair the components use is checked against WCAG contrast in both themes and every shipped brand, on every CI run.',
          '<strong>Tokens first.</strong> Components contain no raw colors, radii, or easing curves. Changing a token changes everything that uses it.',
          '<strong>Framework agnostic.</strong> Plain CSS and plain JavaScript. Thin wrappers for React or Vue can come later without changing the CSS.',
          '<strong>Motion is optional.</strong> Reduced motion and the pause switch are honored by the CSS and by every behavior.',
          '<strong>Safe to layer.</strong> All CSS sits in <code class="ha-inline-code">@layer ha-tokens, ha-base, ha-components</code>, so your own unlayered styles always win without specificity fights.',
        ]),
        h2('Quick start'),
        ol([
          `Install the package or link the CDN. See ${'<a href="' + URLS.installation + '">Installation</a>'} for npm, pnpm, yarn, the CDN, Tailwind, and Jest.`,
          `Import the stylesheet and set a theme attribute on ${ic('<html>')}.`,
          `Use the classes. Add behaviors only where you need them.`,
        ]),
        code('html', `
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta name="color-scheme" content="light dark">
  <link rel="stylesheet" href="${CDN(v)}/halora.min.css">
</head>
<body>
  <div class="ha-page-lights" aria-hidden="true"></div>
  <main class="ha-container">
    <h1 class="ha-display">Hello, <span class="ha-hl">Halora</span></h1>
    <p class="ha-lede">Tokens, components, and behaviors.</p>
    <a class="ha-button ha-button--primary" href="#">Get started</a>
  </main>
</body>
</html>`),
        h2('Browser support'),
        p('Halora targets current evergreen browsers: Chrome and Edge 111+, Safari 16.4+, and Firefox 113+. It relies on cascade layers, <code class="ha-inline-code">color-mix()</code>, the native <code class="ha-inline-code">&lt;dialog&gt;</code> element, and <code class="ha-inline-code">:has()</code> for scroll locking. Subgrid is used as an enhancement for equal-height cards, with a flex fallback.'),
        h2('What to read next'),
        ul([
          `<a href="${URLS.theming}">Theming and brands</a>: the theme contract and how to add a brand.`,
          `<a href="${URLS.tokens}">Tokens</a>: every color, size, and motion value, with live contrast ratios.`,
          `<a href="${URLS.button}">Components</a>: demos for every variant with accessibility notes.`,
          `<a href="${URLS.upgrading}">Upgrading to 0.2</a>: what changed from 0.1.`,
        ]),
      ].join('\n'),
    },
    {
      key: 'installation',
      title: 'Installation',
      description: 'Install Halora from a GitHub release tarball with npm, pnpm, or yarn, from the CDN, or with the Tailwind preset and the IIFE bundle for static sites.',
      lede: 'Pick the path that matches your stack. Every path ends with the same stylesheet.',
      keywords: 'npm pnpm yarn cdn tailwind iife tarball install',
      source: 'site/pages/start.mjs',
      body: [
        h2('Package managers'),
        p(`Halora ships as a tarball attached to each GitHub release. The package is <code class="ha-inline-code">@originlabsbr/halora</code> and has no runtime dependencies. Once published to the npm registry, the same name will install with <code class="ha-inline-code">npm i @originlabsbr/halora</code>.`),
        code('bash', `
# npm
npm install ${TAR(v)}

# pnpm
pnpm add ${TAR(v)}

# yarn
yarn add ${TAR(v)}`),
        h3('Import in a bundler'),
        code('js', `
// everything: tokens, base, components (the default Halora brand)
import '@originlabsbr/halora/css';

// or one layer at a time
import '@originlabsbr/halora/tokens.css';
import '@originlabsbr/halora/base.css';
import '@originlabsbr/halora/components/button.css';

// an example brand as an add-on (set data-brand="ocean" on <html>)
import '@originlabsbr/halora/brands/ocean.css';

// behaviors, tree-shakeable
import { initTheme } from '@originlabsbr/halora/theme';
import { startReveal } from '@originlabsbr/halora/reveal';
import { initTabs } from '@originlabsbr/halora/tabs';
import { toast } from '@originlabsbr/halora/toast';`),
        h3('Fonts'),
        p('Halora does not bundle fonts. The default brand uses Inter and JetBrains Mono, with optional Saira Condensed for large numerals. Your own brand can name any families. Self-host them or use a font service, with <code class="ha-inline-code">font-display: swap</code> and only the weights you use.'),
        code('html', `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap">`),
        h2('CDN'),
        p(`Every release is served at an immutable, versioned path. <code class="ha-inline-code">halora@latest</code> follows the newest release and is cached for a short time only, so pin a version in production.`),
        table(
          ['File', 'URL'],
          [
            ['halora.min.css', `${CDN(v)}/halora.min.css`],
            ['halora.css', `${CDN(v)}/halora.css`],
            ['Ocean bundle', `${CDN(v)}/bundles/halora.ocean.min.css`],
            ['Brand files', `${CDN(v)}/brands/ocean.css (also forest.css and mono.css)`],
            ['tokens.css', `${CDN(v)}/tokens.css`],
            ['tokens.json', `${CDN(v)}/tokens.json`],
            ['halora.iife.js', `${CDN(v)}/halora.iife.js`],
            ['theme-init.js', `${CDN(v)}/theme-init.js`],
            ['ES modules', `${CDN(v)}/js/index.js`],
          ],
          { mono: [0] },
        ),
        code('html', `
<link rel="stylesheet" href="${CDN(v)}/halora.min.css">
<script src="${CDN(v)}/halora.iife.js" defer></script>
<script>
  addEventListener('DOMContentLoaded', function () { Halora.init({ themeKey: 'theme' }); });
</script>`),
        callout('tip', '<p>The CDN responds with <code class="ha-inline-code">Access-Control-Allow-Origin: *</code>, so you can add <code class="ha-inline-code">integrity</code> and <code class="ha-inline-code">crossorigin="anonymous"</code> attributes to pin the exact bytes.</p>'),
        h2('Static sites with the IIFE bundle'),
        p(`Sites without a build step load <code class="ha-inline-code">halora.iife.js</code>. It defines <code class="ha-inline-code">window.Halora</code> with every behavior. Put the pre-paint snippet in the head so the theme is set before first paint.`),
        code('html', `
<head>
  <script>
    (function(){var d=document.documentElement,t="light",q="(prefers-color-scheme: dark)";
    try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")t=s;else if(matchMedia(q).matches)t="dark"}
    catch(e){try{if(matchMedia(q).matches)t="dark"}catch(_){}}
    d.setAttribute("data-theme",t)})();
  </script>
  <link rel="stylesheet" href="${CDN(v)}/halora.min.css">
</head>`),
        p(`If your Content Security Policy forbids inline scripts, serve <code class="ha-inline-code">theme-init.js</code> instead, or generate a snippet for your own storage key with <code class="ha-inline-code">themeInitScript({ storageKey })</code>.`),
        h2('Tailwind CSS'),
        p(`The preset maps Tailwind theme keys to the CSS variables, so utilities follow the active theme and brand. It works with Tailwind 3. Keep importing the Halora stylesheet so the variables exist.`),
        callout('warn', `<p><strong>The preset turns off Tailwind's preflight</strong> (<code class="ha-inline-code">corePlugins: { preflight: false }</code>). Tailwind's reset is unlayered, so it would override Halora's layered button and form styles. Halora's own <code class="ha-inline-code">base.css</code> is the reset, so import <code class="ha-inline-code">@originlabsbr/halora/css</code> once, before your Tailwind CSS. If you need preflight back, set <code class="ha-inline-code">corePlugins: { preflight: true }</code> in your config, and expect to restyle buttons.</p>`),
        code('js', `
// tailwind.config.js (CommonJS)
module.exports = {
  presets: [require('@originlabsbr/halora/tailwind-preset')],
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
};

// tailwind.config.mjs (ESM)
import preset from '@originlabsbr/halora/tailwind-preset';
export default { presets: [preset], content: ['./src/**/*.{js,ts,html}'] };`),
        table(
          ['Theme key', 'Examples'],
          [
            ['colors', 'bg-canvas, bg-surface, bg-surface-2, text-ink, text-muted, text-faint, border-line, border-line-strong, bg-accent-fill, text-accent-on, text-accent-text, text-danger, text-success'],
            ['fontFamily', 'font-sans, font-mono, font-display'],
            ['fontSize', 'text-display, text-h1, text-h2, text-h3, text-lede, text-body, text-small, text-caption'],
            ['borderRadius', 'rounded-sm, rounded-md, rounded-lg, rounded-card, rounded-pill'],
            ['boxShadow', 'shadow-glass, shadow-raised, shadow-accent, shadow-overlay'],
            ['Other', 'ease-halora, duration-reveal, z-ha-header, max-w-ha-page, ha-sm and ha-md screens, p-ha-4 spacing'],
          ],
          { mono: [0] },
        ),
        callout('note', '<p>Tailwind opacity modifiers such as <code class="ha-inline-code">bg-accent/50</code> do not work with colors that come from CSS variables. Use <code class="ha-inline-code">color-mix()</code> in CSS for translucent tints.</p>'),
        h2('Jest and Create React App'),
        p('Jest 27 (the version in Create React App 5) does not read the package <code class="ha-inline-code">exports</code> map and cannot import CSS. Map the subpaths to files, stub the CSS, and let Jest transform the ES modules.'),
        code('json', `
{
  "jest": {
    "moduleNameMapper": {
      "^@originlabsbr/halora/(theme|reveal|header|motion|dialog|particles|tabs|menu|tooltip|toast)$": "<rootDir>/node_modules/@originlabsbr/halora/dist/js/$1.js",
      "^@originlabsbr/halora$": "<rootDir>/node_modules/@originlabsbr/halora/dist/js/index.js",
      "^@originlabsbr/halora/(css|css/min|.*\\\\.css)$": "<rootDir>/test/style-stub.js"
    },
    "transformIgnorePatterns": ["/node_modules/(?!@originlabsbr/halora)"]
  }
}`, { title: 'package.json (CRA supports these two keys)' }),
        code('js', `
// test/style-stub.js
module.exports = {};`),
        p('Newer Jest versions (28 and up) read the <code class="ha-inline-code">exports</code> map, so only the CSS stub is needed there.'),
        h2('TypeScript'),
        p('Token names are typed, and every behavior ships declarations. Subpath imports such as <code class="ha-inline-code">@originlabsbr/halora/theme</code> and <code class="ha-inline-code">@originlabsbr/halora/css</code> type-check with <code class="ha-inline-code">moduleResolution: node</code> (Create React App) as well as with <code class="ha-inline-code">node16</code> and <code class="ha-inline-code">bundler</code>, because the package ships <code class="ha-inline-code">typesVersions</code>.'),
        code('js', `
import type { TokenName, ColorToken } from '@originlabsbr/halora/tokens';
import { cssVar } from '@originlabsbr/halora/tokens';

cssVar('accent-fill'); // "var(--ha-accent-fill)"`),
        h2('Package contents'),
        table(
          ['Export', 'File'],
          [
            ['@originlabsbr/halora', 'dist/js/index.js, ESM entry with every behavior'],
            ['/css, /css/min', 'dist/halora.css, dist/halora.min.css'],
            ['/tokens.css, /base.css, /components.css', 'Individual layers'],
            ['/components/*', 'One CSS file per component'],
            ['/brands/*', 'halora.css, ocean.css, forest.css, mono.css (scoped by data-brand), and the deprecated origin.css alias'],
            ['/bundles/*', 'Per-brand full bundles, for example halora.ocean.min.css'],
            ['/theme, /reveal, /header, /motion, /dialog, /particles, /tabs, /menu, /tooltip, /toast', 'Behavior modules'],
            ['halora-check-brand', 'A command that checks the contrast of your own brand file'],
            ['/theme-init', 'Pre-paint script file'],
            ['/iife', 'dist/halora.iife.js for window.Halora'],
            ['/tokens, /tokens.json', 'Token names, values, and types'],
            ['/tailwind-preset', 'CommonJS and ESM presets'],
          ],
          { mono: [0] },
        ),
      ].join('\n'),
    },
    {
      key: 'accessibility',
      title: 'Accessibility',
      description: 'How Halora enforces WCAG 2.2 AA: a contrast test over every token pair, focus rings, reduced motion, touch targets, and semantic markup guidance.',
      lede: 'Accessibility is a test in the repository, not a promise in the docs.',
      keywords: 'wcag aa contrast focus reduced motion axe screen reader keyboard',
      source: 'site/pages/start.mjs',
      body: [
        h2('The contrast gate'),
        p(`The token test computes WCAG contrast for every text and background pair that the components use, in both themes and every shipped brand. Translucent surfaces are composited over the canvas first. The build fails below 4.5:1 for text, and below 3:1 for large text and the focus ring.`),
        table(
          ['Pair', 'Minimum', 'Used for'],
          [
            ['text, muted, faint on canvas, surface, glass, raised', '4.5:1', 'Body copy, secondary copy, captions'],
            ['accent-text on canvas, surface, glass', '4.5:1', 'Links, eyebrows, stat numbers'],
            ['on-accent on accent-fill and accent-fill-hover', '4.5:1', 'Primary buttons, active pills, badges'],
            ['danger, success, info, warning on canvas and surface', '4.5:1', 'Status text'],
            ['status colors on a 6% tint of themselves, and text and muted on that tint', '4.5:1', 'Soft badges and alerts'],
            ['code tokens on code-bg', '4.5:1', 'Syntax highlighting'],
            ['hl-from, hl-to on canvas', '3:1', 'Large gradient headings'],
            ['focus-ring on canvas, surface, surface-2', '3:1', 'Keyboard focus outline'],
          ],
          { mono: [] },
        ),
        p(`The <a href="${URLS.tokens}">Tokens page</a> recomputes these ratios in your browser, so you can see them change with the theme.`),
        h2('Built in behavior'),
        a11yList([
          '<strong>Focus.</strong> <code class="ha-inline-code">:focus-visible</code> draws a 2px outline from the <code class="ha-inline-code">focus-ring</code> token with a 3px offset. Interactive cards use <code class="ha-inline-code">:focus-within</code>.',
          '<strong>Reduced motion.</strong> <code class="ha-inline-code">prefers-reduced-motion: reduce</code> and the pause switch turn off CSS animation and transitions, show all revealed content, and stop particles.',
          '<strong>Touch targets.</strong> Controls are at least 40px on desktop and 44px on phones.',
          '<strong>Text size.</strong> Body copy is 16px or more, labels are 13px or more at weight 500, and the article measure is 68ch.',
          '<strong>Skip link and landmarks.</strong> <code class="ha-inline-code">.ha-skip-link</code> and <code class="ha-inline-code">.ha-visually-hidden</code> are in the base layer.',
          '<strong>Native elements.</strong> Dialogs use <code class="ha-inline-code">&lt;dialog&gt;</code>, so focus trapping, Escape, and inertness of the page come from the browser.',
        ]),
        h2('Your part'),
        p('CSS cannot make a page accessible by itself. These are the things the markup has to do.'),
        doDont(
          ['Use real <code>&lt;button&gt;</code> and <code>&lt;a&gt;</code> elements for controls.', 'Keep one <code>&lt;h1&gt;</code> per page and a logical heading order.', 'Give icon-only buttons an <code>aria-label</code> that names the action.', 'Hide decorative glows and particles from assistive technology with <code>aria-hidden="true"</code>.', 'Set <code>aria-pressed</code> on toggle buttons and <code>aria-current</code> on the active item.'],
          ['Use <code>accent</code> or <code>accent-light</code> as a text color. They are for decoration.', 'Put <code>faint</code> on body copy. It is for captions and metadata.', 'Convey state by color alone.', 'Autoplay moving content without a pause control placed at least 24px from what it controls.', 'Remove the focus outline without replacing it.'],
        ),
        h2('Check your own brand'),
        p('The same pairs are available as a command. Run it on a brand file and it prints every ratio and exits with an error when one fails.'),
        code('bash', `
npx halora-check-brand ./acme.css`),
        h2('Automated checks'),
        p('The repository runs axe-core through Playwright on the landing page and the documentation pages, in both themes and in more than one brand, on every CI run. Axe catches roughly a third of issues. Keyboard and screen reader checks still matter.'),
        code('bash', `
npm run build:all
npm run a11y`),
      ].join('\n'),
    },
    {
      key: 'mobile',
      title: 'Mobile guidelines',
      description: 'The mobile rules Halora builds in: icon and label pairs, hero copy, button groups, glows, touch targets, and the test viewports.',
      lede: 'Halora follows one set of rules on phones and implements them in the CSS, so you do not have to remember them.',
      keywords: 'phone responsive 320 touch target button group glow overflow viewport',
      source: 'site/pages/start.mjs',
      body: [
        h2('Icon and label pairs'),
        p(`An icon and its label are one inline-flex unit. The icon never stacks above the text. It is ${ic('flex: none')}, aligned to the first line, and long labels wrap beside it with a hanging indent. Below 520px a meta row becomes a centered column of such units, one per line.`),
        demo(`
<ul class="ha-meta">
  <li class="ha-meta__item">${icons.cap}<span>Senior Product Designer at Northwind Analytics</span></li>
  <li class="ha-meta__item">${icons.pin}<span>Lisbon, Portugal</span></li>
</ul>`, { stage: 'doc-demo__stage--col', note: 'Resize the window under 520px. The icons stay beside their text.' }),
        h2('Hero copy'),
        a11yList([
          'Headings use <code class="ha-inline-code">text-wrap: balance</code> and paragraphs use <code class="ha-inline-code">pretty</code>, which Halora sets in the base layer.',
          'Font sizes step down with <code class="ha-inline-code">clamp()</code>. The display size is 44px at its smallest.',
          'Keep the role or eyebrow line to two lines at most.',
        ]),
        h2('Button groups'),
        p('Under 480px a group stacks into full-width buttons, each at least 44px tall with its label on one line. For short labels, add <code class="ha-inline-code">ha-button-group--cols</code> for an equal two-column grid. Never leave a ragged row of mixed widths.'),
        demo(`
<div class="ha-button-group ha-button-group--cols">
  <a class="ha-button ha-button--primary" href="#">Start</a>
  <a class="ha-button ha-button--secondary" href="#">Docs</a>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Glows and gradients'),
        p('Glows fade to fully transparent inside their own box. Use <code class="ha-inline-code">.ha-glow</code>, which is sized with <code class="ha-inline-code">min(..., 100vw)</code> and a <code class="ha-inline-code">closest-side</code> radial gradient, and never clip it with <code class="ha-inline-code">overflow: hidden</code> at a visible boundary. Prefer one fixed <code class="ha-inline-code">.ha-page-lights</code> layer over per-section halos.'),
        h2('Touch targets, text, and the header'),
        a11yList([
          'Touch targets are 44px or more on phones. Small buttons and segmented items grow to 44px under 640px.',
          'A header with a brand, a language switch, and a theme toggle fits at 320px. Use <code class="ha-inline-code">ha-header--compact-brand</code> to hide the brand name below 480px.',
          'Body text is 16px or more. There is no horizontal overflow at 320px.',
          'The sticky header is at most 64px tall, with no wrapping navigation. Collapse your navigation into a drawer or menu on phones.',
        ]),
        h2('Test at these sizes'),
        table(['Viewport', 'Why'], [['320 x 640', 'Smallest supported width'], ['360 x 780', 'Common Android'], ['390 x 844', 'Common iPhone'], ['430 x 932', 'Large iPhone'], ['768 x 1024', 'Tablet portrait']], { mono: [0] }),
        p('Check each size in both themes. This documentation site is tested the same way.'),
      ].join('\n'),
    },
  ];
}
