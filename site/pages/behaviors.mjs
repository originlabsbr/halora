import { a11yList, callout, code, demo, h2, h3, ic, p, table, ul } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';
import { URLS } from '../nav.mjs';

const SRC = 'site/pages/behaviors.mjs';
const api = (rows) => table(['Name', 'Signature', 'Description'], rows, { mono: [0] });
const ic2 = (s) => `<code class="ha-inline-code">${s}</code>`;

export function behaviorPages(ctx) {
  const sizes = ctx.sizes;
  return [
    {
      key: 'behaviors',
      title: 'Behaviors',
      nav: 'Overview',
      description: 'Halora behaviors are small, dependency-free JavaScript modules for theme, scroll reveal, header, motion, dialogs, and particles, as ESM and as one IIFE.',
      lede: 'Small modules that wire up the accessible defaults. Zero dependencies, safe to import on the server.',
      keywords: 'javascript esm iife window.Halora init tree-shaking ssr',
      source: SRC,
      body: [
        h2('Modules'),
        table(
          ['Module', 'Import', 'Does'],
          [
            ['theme', '@originlabsbr/halora/theme', 'Theme contract, storage key, toggle labels, pre-paint snippet.'],
            ['reveal', '@originlabsbr/halora/reveal', 'Scroll reveal with the v3 rules.'],
            ['header', '@originlabsbr/halora/header', 'Scroll state for the pill header.'],
            ['motion', '@originlabsbr/halora/motion', 'Pause switch and reduced-motion helpers.'],
            ['dialog', '@originlabsbr/halora/dialog', 'Open and close helpers, backdrop click, hash deep links.'],
            ['particles', '@originlabsbr/halora/particles', 'Optional canvas field behind the page.'],
          ],
        ),
        h2('Use as ES modules'),
        code('js', `
import { initTheme } from '@originlabsbr/halora/theme';
import { initHeader } from '@originlabsbr/halora/header';
import { startReveal } from '@originlabsbr/halora/reveal';
import { initDialogs } from '@originlabsbr/halora/dialog';

initTheme({ storageKey: 'theme' });
initHeader();
startReveal();
initDialogs({ hash: true });`),
        p('Every module is a separate file with no side effects on import, so bundlers drop what you do not use, and importing on the server does not touch <code class="ha-inline-code">window</code> or <code class="ha-inline-code">document</code>.'),
        h2('Use without a build'),
        code('html', `
<script src="https://designsystem.lab.mateuseap.com/cdn/halora@${ctx.version}/halora.iife.js" defer></script>
<script>
  addEventListener('DOMContentLoaded', function () {
    Halora.init({ themeKey: 'originlabs-theme', hash: true });
    // or call pieces: Halora.theme.initTheme(...), Halora.reveal.startReveal(), ...
  });
</script>`),
        api([
          ['Halora.init', '(options?) => void', `One call for the common case. Options: ${ic2('themeKey')}, ${ic2('reveal')} (false to skip), ${ic2('dialogs')} (false to skip), ${ic2('hash')}.`],
          ['Halora.version', 'string', 'The package version.'],
          ['Halora.theme, reveal, header, motion, dialog, particles', 'namespaces', 'Every export of the module.'],
        ]),
        h2('Events'),
        table(['Event', 'On', 'Detail'], [['ha:themechange', 'document', '{ theme: "light" | "dark" }'], ['ha:motionchange', 'document', '{ motion: "on" | "off" }']], { mono: [0] }),
        h2('Size'),
        p(`All behaviors together, minified and gzipped, are ${(sizes.js / 1024).toFixed(1)} kB. CI fails above 8 kB.`),
        h2('Markup hooks'),
        table(['Attribute or class', 'Used by'], [['data-ha-theme-toggle', 'theme'], ['data-ha-motion-toggle', 'motion'], ['data-ha-dialog-open="id", data-ha-dialog-close', 'dialog'], ['.ha-header, .is-scrolled', 'header'], ['.ha-reveal, .is-visible, .is-instant', 'reveal'], ['canvas.ha-particles', 'particles']], { mono: [0] }),
      ].join('\n'),
    },
    {
      key: 'theme',
      title: 'Theme',
      description: 'API reference for the theme behavior: resolveTheme, initTheme with a configurable storage key, themeInitScript, and toggle labels.',
      lede: 'The theme contract as code. It keeps each site’s existing storage key.',
      keywords: 'initTheme themeInitScript resolveTheme storage key dark light prefers-color-scheme',
      source: SRC,
      body: [
        h2('Usage'),
        code('js', `
import { initTheme } from '@originlabsbr/halora/theme';

const theme = initTheme({
  storageKey: 'gabarito-theme',
  labels: { toLight: 'Mudar para o tema claro', toDark: 'Mudar para o tema escuro' },
});

theme.toggle();      // switch and store
theme.set('dark');   // set and store
theme.theme;         // "dark"
theme.destroy();`),
        p(`${ic2('initTheme')} reads the attribute the pre-paint snippet already set, or resolves it if it is missing. It wires every ${ic2('[data-ha-theme-toggle]')} by delegation, so buttons rendered later work too. It follows OS changes while the visitor has not chosen, and follows other tabs through the storage event.`),
        h2('Pre-paint snippet'),
        p('Put this in the head so the theme is set before first paint. Generate it for any storage key, or use the file <code class="ha-inline-code">@originlabsbr/halora/theme-init</code> for the default key.'),
        code('js', `
import { themeInitScript } from '@originlabsbr/halora/theme';

const snippet = themeInitScript({ storageKey: 'originlabs-theme' });
// <script>\${snippet}</script>`),
        h2('API'),
        api([
          ['resolveTheme', '({ stored, prefersDark }) => "light" | "dark"', 'Pure rule: a valid stored value wins, then the OS preference, then light.'],
          ['initTheme', '(options?) => ThemeController', 'Wire toggles, storage, OS changes. Calling it again replaces the previous controller.'],
          ['themeInitScript', '({ storageKey? }) => string', 'The head snippet. Escapes the key. Never throws.'],
          ['themeLabel', '(theme, labels?) => string', 'The action label for a toggle.'],
          ['getTheme', '(root?) => Theme', 'Read data-theme.'],
          ['readStoredTheme', '(key?, storage?) => Theme | null', 'Read and validate the stored value.'],
          ['systemPrefersDark', '() => boolean', 'The media query.'],
        ]),
        h3('Options'),
        table(['Option', 'Default', 'Description'], [['storageKey', '"theme"', 'localStorage key.'], ['toggleSelector', '"[data-ha-theme-toggle]"', 'Which buttons toggle.'], ['labels', 'English', '{ toLight, toDark }.'], ['root', 'document.documentElement', 'Element that gets data-theme.'], ['storage', 'localStorage', 'Any getItem/setItem object.'], ['onChange', 'none', 'Called with the new theme.']], { mono: [0] }),
        callout('note', '<p>The attribute is the single source of truth. Components read colors from CSS, never from JavaScript, so you can set <code class="ha-inline-code">data-theme</code> yourself if you prefer.</p>'),
      ].join('\n'),
    },
    {
      key: 'reveal',
      title: 'Reveal',
      description: 'The scroll reveal behavior and its v3 rules: threshold 0, no negative rootMargin, a hidden state only under html.ha-reveal-on, mutation support, and safe fallbacks.',
      lede: 'Content fades up as it enters the screen, and is never left invisible.',
      keywords: 'scroll animation intersection observer ha-reveal fade',
      source: SRC,
      body: [
        h2('Usage'),
        demo(`
<section class="ha-reveal">First block</section>
<section class="ha-reveal" style="--ha-i:1">Second block, 80ms later</section>`, { note: 'The blocks on this page use the same script. Scroll the landing page to see it.', hideCode: false, stage: 'doc-demo__stage--col' }),
        code('js', `
import { startReveal } from '@originlabsbr/halora/reveal';

const stop = startReveal();          // idempotent: call after each render
startReveal({ selector: '[data-reveal]', visibleClass: 'in' });
stop();                              // disconnect observers`),
        h2('The rules'),
        a11yList([
          '<strong>Hidden only when it can run.</strong> The hidden state lives under <code class="ha-inline-code">html.ha-reveal-on</code>, which the script adds only when JavaScript runs, motion is allowed, and <code class="ha-inline-code">IntersectionObserver</code> exists. A failed script, reduced motion, or the pause switch leaves everything visible.',
          '<strong>Any pixel reveals.</strong> The observer uses <code class="ha-inline-code">threshold: 0</code> and no negative <code class="ha-inline-code">rootMargin</code>. A negative margin leaves elements that stop in that band invisible while on screen.',
          '<strong>On every call.</strong> Elements already on screen animate in at once; elements above the viewport appear without a transition. Calling <code class="ha-inline-code">startReveal()</code> again tears down the old observer and rescans.',
          '<strong>New nodes count.</strong> A <code class="ha-inline-code">MutationObserver</code> picks up elements that are rendered later, such as cards remounted after a language switch.',
          '<strong>Fallbacks.</strong> Print, no <code class="ha-inline-code">IntersectionObserver</code>, reduced motion, and the pause switch all reveal everything.',
          '<strong>Motion.</strong> 24px or less of travel, 700ms, the shared easing, and a stagger of at most 240ms through <code class="ha-inline-code">--ha-i</code>.',
        ]),
        h2('API'),
        api([
          ['startReveal', '(options?) => teardown', 'Start or restart. Options: root, selector, visibleClass, instantClass, observeMutations.'],
          ['revealAll', '(options?) => void', 'Show everything now and drop the hidden state.'],
          ['initialState', '(rect, viewportHeight) => "instant" | "now" | "wait"', 'Pure rule used for the first pass.'],
          ['canReveal', '() => boolean', 'Whether the hidden state may be used.'],
        ]),
        h2('CSS'),
        code('css', `
html.ha-reveal-on .ha-reveal:not(.is-visible) {
  opacity: 0;
  transform: translateY(var(--ha-reveal-distance));
}`),
      ].join('\n'),
    },
    {
      key: 'header-js',
      title: 'Header behavior',
      nav: 'Header',
      description: 'The header behavior toggles a scrolled class on the pill header with a configurable threshold.',
      lede: 'One scroll listener that flips one class.',
      keywords: 'initHeader scroll is-scrolled pill',
      source: SRC,
      body: [
        h2('Usage'),
        code('js', `
import { initHeader } from '@originlabsbr/halora/header';

const stop = initHeader({ selector: '.ha-header', threshold: 24, className: 'is-scrolled' });`),
        p('The listener is passive and only touches the DOM when the state changes. It runs once on init, so a page that loads already scrolled starts in the pill state.'),
        api([['initHeader', '(options?) => destroy', 'Options: selector, threshold, className.'], ['isScrolled', '(scrollY, threshold?) => boolean', 'Pure rule: scrollY > threshold.']]),
        p(`See the <a href="${URLS.header}">Header component</a> for the markup and the mobile layout.`),
      ].join('\n'),
    },
    {
      key: 'motion',
      title: 'Motion',
      description: 'The motion behavior: a pause switch that sets data-motion="off", and helpers for prefers-reduced-motion.',
      lede: 'One place that answers “may things move?”.',
      keywords: 'reduced motion pause switch data-motion initMotionSwitch motionAllowed',
      source: SRC,
      body: [
        h2('Usage'),
        code('js', `
import { initMotionSwitch, motionAllowed, onMotionChange } from '@originlabsbr/halora/motion';

initMotionSwitch({ storageKey: null });   // wire [data-ha-motion-toggle]

if (motionAllowed()) startMarquee();
const off = onMotionChange((allowed) => (allowed ? start() : stop()));`),
        p(`Motion is allowed when the visitor has not asked for reduced motion and has not paused animations. The pause switch sets ${ic2('data-motion="off"')} on the root. The base CSS then disables animations and transitions, and reveal and particles stop.`),
        demo(`
<button type="button" class="ha-motion-toggle" data-ha-motion-toggle aria-pressed="false"><span class="ha-motion-toggle__pause">${icons.pause}</span><span class="ha-motion-toggle__play">${icons.play}</span>Pause animations</button>`, { stage: 'doc-demo__stage--center' }),
        api([
          ['motionAllowed', '() => boolean', 'Not reduced, not paused.'],
          ['prefersReducedMotion', '() => boolean', 'The media query.'],
          ['getMotion / setMotion', '(state) => void', '"on" or "off". setMotion can persist to a storage key.'],
          ['onMotionChange', '(callback) => unsubscribe', 'Fires for the media query and for the pause switch.'],
          ['initMotionSwitch', '({ selector?, storageKey? }) => destroy', 'Wire the buttons. aria-pressed true means paused.'],
        ]),
        callout('note', '<p>A visible pause control is required by the family contract for foreground auto-moving content. Put it at least 24px from that content.</p>'),
      ].join('\n'),
    },
    {
      key: 'dialog-js',
      title: 'Dialog behavior',
      nav: 'Dialog',
      description: 'API reference for the dialog helpers: openDialog, closeDialog, initDialogs, backdrop detection, and hash deep links.',
      lede: 'Focus restore, backdrop click, and deep links on top of the native dialog.',
      keywords: 'openDialog closeDialog initDialogs isBackdropClick hash',
      source: SRC,
      body: [
        h2('Usage'),
        code('js', `
import { initDialogs, openDialog, closeDialog } from '@originlabsbr/halora/dialog';

const stop = initDialogs({ hash: true });   // data-ha-dialog-open / close, backdrop, hash`),
        api([
          ['initDialogs', '({ root?, selector?, hash? }) => destroy', 'Wire all dialogs under root. With hash true, #id opens a dialog on load and on hashchange.'],
          ['openDialog', '(dialog, { trigger?, hash? }) => void', 'Call showModal, or set the open attribute without it. Remembers the trigger.'],
          ['closeDialog', '(dialog, { hash? }) => void', 'Close. The close event restores focus and clears the hash.'],
          ['isBackdropClick', '(event, dialog) => boolean', 'True when the click targets the dialog and lands outside its box.'],
          ['idFromHash', '(hash) => string', '"#cv" to "cv".'],
        ]),
        p(`Backdrop detection compares the click position with the dialog rectangle, so a click on empty space inside the dialog does not close it. Escape is handled by the browser.`),
        p(`See the <a href="${URLS.dialog}">Dialog component</a> for markup.`),
      ].join('\n'),
    },
    {
      key: 'particles',
      title: 'Particles',
      description: 'An optional drifting depth field on a canvas behind the page: theme and brand aware, reduced motion safe, paused when hidden, with a DPR cap and area-scaled count.',
      lede: 'A quiet field of light points. Optional, and tuned to stay out of the way.',
      keywords: 'canvas background field depth stars startParticles performance',
      source: SRC,
      body: [
        h2('Usage'),
        code('html', `<canvas class="ha-particles" aria-hidden="true"></canvas>`),
        code('js', `
import { startParticles } from '@originlabsbr/halora/particles';

const stop = startParticles({ canvas: '.ha-particles' });`),
        p('The landing page of this site runs it. It is generalized from the portfolio field.'),
        h2('What it does for performance and accessibility'),
        a11yList([
          'Starts after first paint, 400ms later, through <code class="ha-inline-code">requestIdleCallback</code>, so it never competes with the largest paint.',
          'Particle count scales with the viewport area, clamped to 24 to 160.',
          'The device pixel ratio is capped at 2 and drawing is limited to 30 frames per second.',
          'It pauses when the tab is hidden.',
          'Under reduced motion or the pause switch it draws one still frame and stops.',
          'It follows <code class="ha-inline-code">data-theme</code> and <code class="ha-inline-code">data-brand</code> on the root and re-tones itself.',
          'The canvas is <code class="ha-inline-code">aria-hidden</code> and has <code class="ha-inline-code">pointer-events: none</code>.',
        ]),
        h2('API'),
        api([
          ['startParticles', '({ canvas?, palettes? }) => destroy', 'Start the field. Palettes are keyed by brand and theme.'],
          ['particleCount', '(width, height) => number', 'One per 9000 square pixels, clamped to 24..160.'],
          ['createField, advance, resizeField, retone', 'pure functions', 'The simulation, testable without a canvas.'],
          ['depthFade', '(z) => number', 'Fade in when far, out when near.'],
          ['PALETTES', '{ origin, gabarito }', 'rgb tones and a max alpha per theme.'],
        ]),
        callout('tip', '<p>Pass your own <code class="ha-inline-code">palettes</code> for a custom brand: <code class="ha-inline-code">{ acme: { light: { tones: [[r,g,b]], maxAlpha: .5 }, dark: {...} } }</code>.</p>'),
      ].join('\n'),
    },
  ];
}
