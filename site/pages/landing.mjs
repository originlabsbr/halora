import { icons } from '../lib/icons.mjs';
import { mark, REPO } from '../lib/layout.mjs';
import { copyButton } from '../lib/ui.mjs';
import { URLS } from '../nav.mjs';

const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
const TARBALL = (v) => `https://github.com/originlabsbr/halora/releases/download/v${v}/originlabsbr-halora-${v}.tgz`;

const features = [
  ['palette', 'Design tokens', 'Semantic color, type, space, radius, shadow, and motion tokens as <code class="ha-inline-code">--ha-*</code> custom properties, JSON, and a Tailwind preset. Light and dark are both first class.', '#ff8c42'],
  ['layers', 'Glass components', 'Forms, feedback, navigation, data display, media frames, layout helpers, and marketing blocks. Plain CSS classes, and every value comes from a token.', '#ff4d00'],
  ['zap', 'Small behaviors', 'Theme, reveal, header, tabs, menus, tooltips, toasts, dialogs, and particles. Zero dependencies, tree-shakeable ESM, plus one IIFE for static sites.', '#c2410c'],
  ['eye', 'Accessible by test', 'A contrast gate runs over every text and background pair, in both themes and every brand. Focus rings, reduced motion, and touch targets are built in.', '#8b5cf6'],
  ['code', 'Any stack', 'React, Gatsby, Vite, Tailwind, or a static HTML file. No framework runtime, and no build step required.', '#14b8a6'],
  ['box', 'Make it yours', 'A brand is one small CSS file. Start from a template, run the contrast checker on it, and switch with one attribute.', '#2563eb'],
];

const families = [
  ['edit', 'Forms', 'Inputs, selects, checkboxes, radios, switches, fields, and form layout.', 'input'],
  ['bell', 'Feedback', 'Alerts, toasts, progress, spinners, skeletons, empty states, and dialogs.', 'alert'],
  ['menu', 'Navigation', 'Header, tabs, breadcrumb, pagination, sidebar, and dropdown menus.', 'tabs'],
  ['chart', 'Data display', 'Tables, badges, avatars, accordions, lists, and timelines.', 'table'],
  ['folder', 'Media and layout', 'A frame for any logo, stack, cluster, grid, and aspect ratio helpers.', 'media'],
  ['star', 'Marketing blocks', 'Hero, feature grid, pricing, testimonials, CTA banner, logo cloud, and FAQ.', 'hero-cta'],
];

const used = [
  ['www.mateuseap.com', 'Portfolio', 'https://www.mateuseap.com', 'CRA, TypeScript, Tailwind', 'globe', '#ff8c42'],
  ['blog.mateuseap.com', 'Blog', 'https://blog.mateuseap.com', 'Gatsby 5', 'book', '#ff4d00'],
  ['originlabs.lab.mateuseap.com', 'Origin Labs', 'https://originlabs.lab.mateuseap.com', 'Vite, React 19, TypeScript', 'layers', '#c2410c'],
  ['homelab.mateuseap.com', 'HomeLab', 'https://homelab.mateuseap.com', 'Static HTML, CSS, JS', 'server', '#14b8a6'],
  ['gabarito.lab.mateuseap.com', 'Gabarito', 'https://gabarito.lab.mateuseap.com', 'Vite, vanilla JS, its own brand', 'cap', '#a8e05f'],
];

export function landing(ctx) {
  const install = `npm i ${TARBALL(ctx.version)}`;
  return `<main id="main" tabindex="-1">
<div class="ha-container">
<section class="lp-hero" aria-labelledby="hero-title">
<div class="ha-glow" aria-hidden="true"></div>
<div class="lp-hero__mark" aria-hidden="true">${mark(104)}</div>
<p class="ha-eyebrow"><span class="ha-pulse-dot" aria-hidden="true"></span>Open source design system</p>
<h1 id="hero-title" class="ha-display">Light, glass, and <span class="ha-hl">motion</span> for the web.</h1>
<p class="ha-lede">Tokens, components, and accessible behaviors for any stack. Small, framework agnostic, and tested for WCAG AA contrast in every theme.</p>
<div class="ha-button-group ha-button-group--center">
<a class="ha-button ha-button--primary ha-button--lg" href="${URLS.introduction}">Get started${icons.arrow}</a>
<a class="ha-button ha-button--secondary ha-button--lg" href="${REPO}" rel="noopener">${icons.github}GitHub</a>
</div>
<div class="lp-install"><code tabindex="0" aria-label="Install command"><span class="lp-install__prompt" aria-hidden="true">$</span>${install}</code>${copyButton('Copy install command')}</div>
<p class="ha-small">v${ctx.version}. MIT license. ${kb(ctx.sizes.css)} CSS and ${kb(ctx.sizes.js)} JS, gzipped.</p>
</section>

<section class="ha-section" id="preview" aria-labelledby="preview-title">
<div class="ha-section-heading ha-section-heading--center ha-reveal"><p class="ha-eyebrow">Live preview</p><h2 id="preview-title" class="ha-h1">Switch brand and theme in place</h2><p class="ha-lede">This is a sample interface built from Halora classes. Changing the brand swaps one block of token values. The markup stays the same.</p></div>
<div class="lp-controls ha-reveal">
<div class="lp-controls__group" role="group" aria-labelledby="pv-brand"><span class="lp-controls__label" id="pv-brand">Brand</span><div class="ha-segmented ha-segmented--sans">${[['halora', 'Halora'], ['ocean', 'Ocean'], ['forest', 'Forest'], ['mono', 'Mono']].map(([id, n], i) => `<button type="button" class="ha-segmented__item" data-preview-brand="${id}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div></div>
<div class="lp-controls__group" role="group" aria-labelledby="pv-theme"><span class="lp-controls__label" id="pv-theme">Theme</span><div class="ha-segmented ha-segmented--sans"><button type="button" class="ha-segmented__item" data-preview-theme="light" aria-pressed="false">Light</button><button type="button" class="ha-segmented__item" data-preview-theme="dark" aria-pressed="true">Dark</button></div></div>
</div>
<div class="lp-frame ha-scope ha-reveal" data-preview data-theme="dark" data-brand="halora" role="group" aria-label="Sample interface">
<div class="ha-page-lights" aria-hidden="true"></div>
<div class="lp-frame__bar"><span class="ha-brand">${mark(26)}<span class="ha-brand__name">Acme</span></span><nav class="lp-frame__nav" aria-label="Sample navigation"><span>Product</span><span>Pricing</span><span>Docs</span></nav><span class="ha-button ha-button--primary ha-button--sm" aria-hidden="true">Sign up</span></div>
<div class="lp-frame__body">
<div class="lp-frame__copy"><span class="ha-badge ha-badge--success">Live now</span><h3>Ship interfaces that feel finished.</h3><p>Glass surfaces, soft light, and type that holds up at every size, in light and dark.</p><div class="ha-button-group"><span class="ha-button ha-button--primary" aria-hidden="true">Start free${icons.arrow}</span><span class="ha-button ha-button--secondary" aria-hidden="true">Talk to us</span></div><ul class="ha-chip-list" aria-label="Sample tags"><li class="ha-chip">${icons.zap}Fast</li><li class="ha-chip">${icons.eye}Accessible</li><li class="ha-chip">${icons.lock}Private</li></ul></div>
<div class="lp-frame__side">
<div class="ha-card ha-card--glass ha-card--wash"><div class="ha-card__header"><span class="ha-icon-tile ha-icon-tile--sm">${icons.zap}</span><h4 class="ha-card__title">Weekly activity</h4></div><div class="ha-stat__value ha-numeral" style="font-size:3.5rem;color:var(--ha-accent-text)">128</div><p class="ha-card__text">Up 12 percent on last week.</p></div>
<div class="ha-card ha-card--glass"><div class="lp-row"><span>Design tokens</span><span class="ha-tag">ready</span></div><div class="lp-row"><span>Components</span><span class="ha-badge ha-badge--soft ha-badge--success">Live</span></div><div class="lp-row"><span>Release</span><span class="ha-badge ha-badge--soft ha-badge--warning">In review</span></div></div>
</div></div></div>
</section>

<section class="ha-section" aria-labelledby="features-title">
<div class="ha-section-heading ha-reveal"><p class="ha-eyebrow">What is inside</p><h2 id="features-title" class="ha-h1">A system, not a stylesheet</h2><p class="ha-lede">Three layers in one package. Use the tokens alone, add the CSS, or add the behaviors. Each layer works without the next.</p></div>
<ul class="lp-features ha-card-grid" role="list" style="--ha-card-min:300px">${features.map(([ic, t, d, c], i) => `<li class="ha-reveal" style="--ha-i:${i % 3}"><article class="ha-card ha-card--glass ha-card--wash" style="--ha-cor:${c}"><span class="ha-icon-tile" style="--ha-cor:${c}">${icons[ic]}</span><h3 class="ha-card__title">${t}</h3><p class="ha-card__text">${d}</p></article></li>`).join('')}</ul>
<div class="ha-stat-grid lp-stats">
<div class="ha-stat ha-reveal"><span class="ha-stat__value ha-numeral">${(ctx.sizes.css / 1024).toFixed(1)}<small style="font-size:.4em"> kB</small></span><span class="ha-stat__label">All CSS, gzipped</span></div>
<div class="ha-stat ha-reveal" style="--ha-i:1"><span class="ha-stat__value ha-numeral">${(ctx.sizes.js / 1024).toFixed(1)}<small style="font-size:.4em"> kB</small></span><span class="ha-stat__label">All behaviors, gzipped</span></div>
<div class="ha-stat ha-reveal" style="--ha-i:2"><span class="ha-stat__value ha-numeral">0</span><span class="ha-stat__label">Runtime dependencies</span></div>
</div>
</section>

<section class="ha-section" aria-labelledby="families-title">
<div class="ha-section-heading ha-reveal"><p class="ha-eyebrow">Components</p><h2 id="families-title" class="ha-h1">Everything a product page needs</h2><p class="ha-lede">Every component has live demos, every variant, usage snippets, and accessibility notes, in both themes and every brand.</p></div>
<ul class="lp-features ha-card-grid" role="list" style="--ha-card-min:300px">${families.map(([ic, t, d, k], i) => `<li class="ha-reveal" style="--ha-i:${i % 3}"><article class="ha-card ha-card--glass ha-card--interactive"><span class="ha-icon-tile">${icons[ic]}</span><h3 class="ha-card__title"><a class="ha-card__link" href="${URLS[k]}" style="text-decoration:none;color:inherit">${t}</a></h3><p class="ha-card__text">${d}</p></article></li>`).join('')}</ul>
</section>

<section class="ha-section" aria-labelledby="used-title">
<div class="ha-section-heading ha-reveal"><p class="ha-eyebrow">Showcase</p><h2 id="used-title" class="ha-h2">Sites built with Halora</h2><p class="ha-lede">A few real sites that use it, on different stacks. They show that the same tokens and behaviors work in a Gatsby blog, a React app, and a static page.</p></div>
<ul class="lp-used ha-card-grid" role="list">${used
    .map(([host, name, href, stack, ic, c], i) => `<li class="ha-reveal" style="--ha-i:${i % 3}"><article class="ha-card ha-card--glass ha-card--interactive" style="--ha-cor:${c}"><div class="ha-card__header"><span class="ha-icon-tile ha-icon-tile--sm" style="--ha-cor:${c}">${icons[ic]}</span><h3 class="ha-card__title"><a class="ha-card__link" href="${href}" rel="noopener" style="text-decoration:none;color:inherit">${name}<span class="ha-visually-hidden"> (opens ${host})</span></a></h3></div><p class="lp-used__host">${host}</p><span class="ha-tag lp-used__stack">${stack}</span></article></li>`)
    .join('')}</ul>
</section>

<section class="ha-section" aria-labelledby="cta-title">
<div class="lp-cta ha-reveal"><h2 id="cta-title" class="ha-h1">Start with the tokens</h2><p class="ha-lede" style="margin:16px auto 0">Install the tarball, import one stylesheet, and add <code class="ha-inline-code">data-theme</code> to your page. The rest is optional.</p><div class="ha-button-group ha-button-group--center"><a class="ha-button ha-button--primary ha-button--lg" href="${URLS.installation}">Install Halora${icons.arrow}</a><a class="ha-button ha-button--secondary ha-button--lg" href="${URLS.tokens}">Browse tokens</a></div></div>
</section>
</div>
</main>`;
}
