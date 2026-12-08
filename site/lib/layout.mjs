import { esc } from './highlight.mjs';
import { icons } from './icons.mjs';
import { GROUPS, URLS } from '../nav.mjs';

export const SITE = 'https://designsystem.lab.mateuseap.com';
export const REPO = 'https://github.com/originlabsbr/halora';

export const sprite = `<svg class="ha-visually-hidden" aria-hidden="true" focusable="false" width="0" height="0"><defs>
<linearGradient id="hm-ring" x1="14" y1="12" x2="52" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb27a"/><stop offset="1" stop-color="#ff4d00"/></linearGradient>
<radialGradient id="hm-aura" cx="32" cy="32" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff4d00" stop-opacity=".34"/><stop offset=".7" stop-color="#ff4d00" stop-opacity=".08"/><stop offset="1" stop-color="#ff4d00" stop-opacity="0"/></radialGradient>
<radialGradient id="hm-spark" cx="43.3" cy="43.3" r="9" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3e6" stop-opacity=".95"/><stop offset=".45" stop-color="#ff8c42" stop-opacity=".45"/><stop offset="1" stop-color="#ff4d00" stop-opacity="0"/></radialGradient>
</defs><symbol id="halora-mark" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="url(#hm-aura)"/><circle cx="32" cy="32" r="16" fill="none" stroke="url(#hm-ring)" stroke-width="6" stroke-linecap="round" stroke-dasharray="82 18.5" transform="rotate(78 32 32)"/><circle cx="43.3" cy="43.3" r="9" fill="url(#hm-spark)"/><circle cx="43.3" cy="43.3" r="3.6" fill="#fff3e6"/></symbol></svg>`;

export const mark = (size = 28, cls = '') => `<svg class="${cls}" width="${size}" height="${size}" aria-hidden="true" focusable="false"><use href="#halora-mark"/></svg>`;

const themeToggle = `<button type="button" class="ha-icon-button ha-icon-button--sm ha-theme-toggle" data-ha-theme-toggle aria-label="Switch theme"><span class="ha-theme-toggle__sun">${icons.sun}</span><span class="ha-theme-toggle__moon">${icons.moon}</span></button>`;

export const BRANDS = [['halora', 'Halora'], ['ocean', 'Ocean'], ['forest', 'Forest'], ['mono', 'Mono']];

const brandSwitch = (cls = '') => `<div class="ha-segmented ha-segmented--sans ${cls}" role="group" aria-label="Brand">${BRANDS.map(([id, name]) => `<button type="button" class="ha-segmented__item" data-brand-choice="${id}" aria-pressed="${id === 'halora'}">${name}</button>`).join('')}</div>`;

// The header uses the Halora dropdown menu itself.
const brandMenu = () => `<div class="ha-dropdown doc-brandmenu"><button type="button" class="ha-button ha-button--secondary ha-button--sm" aria-haspopup="menu" aria-expanded="false" aria-controls="brand-menu" data-brand-trigger><span class="doc-brandmenu__dot" aria-hidden="true"></span><span class="ha-button__label">Brand: <span data-brand-label>Halora</span></span>${icons.down}</button><div class="ha-menu ha-menu--end" id="brand-menu" role="menu" aria-label="Brand" hidden>${BRANDS.map(([id, name]) => `<button type="button" class="ha-menu__item" role="menuitemradio" aria-checked="${id === 'halora'}" data-brand-choice="${id}">${name}</button>`).join('')}</div></div>`;

const PRIMARY = () => [['Docs', URLS.introduction], ['Components', URLS.button], ['Tokens', URLS.tokens], ['Behaviors', URLS.behaviors], ['GitHub', REPO]];
const primaryLinks = () => PRIMARY().map(([n, h]) => `<li><a href="${h}"${h === REPO ? ' rel="noopener"' : ''}>${n}</a></li>`).join('');

export function header(ctx, { docs }) {
  return `<header class="ha-header" data-ha-header><div class="ha-header__bar">
<div class="doc-brandrow"><a class="ha-brand" href="/" aria-label="Halora home">${mark(30)}<span class="ha-brand__name">Halora</span></a><span class="ha-tag doc-version">v${ctx.version}</span></div>
<nav class="ha-header__nav" aria-label="Primary"><a href="${URLS.introduction}">Docs</a><a href="${URLS.button}">Components</a><a href="${URLS.tokens}">Tokens</a><a href="${URLS.behaviors}">Behaviors</a><a href="${REPO}" rel="noopener">GitHub</a></nav>
<div class="ha-header__actions">
<button type="button" class="ha-button ha-button--secondary ha-button--sm doc-search-btn" data-search-open aria-label="Search the documentation" aria-keyshortcuts="Control+K Meta+K /">${icons.search}<span class="doc-search-btn__label">Search</span><kbd class="ha-kbd doc-search-btn__kbd" aria-hidden="true">/</kbd></button>
${brandMenu()}
${themeToggle}
${docs ? `<button type="button" class="ha-icon-button ha-icon-button--sm doc-menu-btn" data-drawer-open aria-label="Open navigation" aria-expanded="false" aria-controls="doc-sidebar">${icons.menu}</button>` : `<button type="button" class="ha-icon-button ha-header__menu-button" data-ha-header-menu aria-controls="site-menu" aria-expanded="false" aria-label="Open menu" data-label-close="Close menu"><span class="ha-header__menu-open">${icons.menu}</span><span class="ha-header__menu-close">${icons.close}</span></button>`}
</div></div>${docs ? '' : `<nav class="ha-header__panel" id="site-menu" aria-label="Menu" hidden><ul class="ha-header__panel-links" role="list">${primaryLinks()}</ul><div class="ha-header__panel-actions">${brandSwitch()}</div></nav>`}</header>`;
}

export function sidebar(ctx, currentKey) {
  const groups = GROUPS.map((g) => {
    const links = g.pages
      .map((k) => {
        const page = ctx.byKey[k];
        if (!page) return '';
        const cur = k === currentKey ? ' aria-current="page"' : '';
        return `<li><a href="${URLS[k]}"${cur}>${esc(page.nav || page.title)}</a></li>`;
      })
      .join('');
    return `<div class="doc-navgroup"><h2 class="doc-navgroup__title">${g.title}</h2><ul role="list">${links}</ul></div>`;
  }).join('');
  return `<nav class="doc-sidebar" id="doc-sidebar" aria-label="Documentation"><div class="doc-sidebar__head"><span class="doc-sidebar__title">Documentation</span><button type="button" class="ha-icon-button ha-icon-button--sm ha-icon-button--plain" data-drawer-close aria-label="Close navigation">${icons.close}</button></div><div class="doc-sidebar__brand">${brandSwitch()}</div><div class="doc-navgroup doc-navgroup--site"><h2 class="doc-navgroup__title">Site</h2><ul role="list">${primaryLinks()}</ul></div>${groups}</nav><div class="doc-scrim" data-drawer-close hidden></div>`;
}

export function footer(ctx) {
  return `<footer class="ha-footer"><div class="ha-container"><div class="ha-footer__grid">
<div><a class="ha-brand" href="/" aria-label="Halora home">${mark(30)}<span class="ha-brand__name">Halora</span></a><p class="doc-footer__text">Light, glass, and motion for the web. Tokens, components, and accessible behaviors for any stack. MIT licensed.</p>
<div class="doc-footer__row"><button type="button" class="ha-motion-toggle" data-ha-motion-toggle aria-pressed="false"><span class="ha-motion-toggle__pause">${icons.pause}</span><span class="ha-motion-toggle__play">${icons.play}</span>Pause animations</button>${brandSwitch()}</div></div>
<div><h2 class="ha-footer__title">Docs</h2><ul class="ha-footer__links" role="list"><li><a href="${URLS.introduction}">Introduction</a></li><li><a href="${URLS.installation}">Installation</a></li><li><a href="${URLS.tokens}">Tokens</a></li><li><a href="${URLS.button}">Components</a></li><li><a href="${URLS.behaviors}">Behaviors</a></li></ul></div>
<div><h2 class="ha-footer__title">Project</h2><ul class="ha-footer__links" role="list"><li><a href="${REPO}">GitHub</a></li><li><a href="${URLS.changelog}">Changelog</a></li><li><a href="${URLS.contributing}">Contributing</a></li><li><a href="${REPO}/blob/main/SECURITY.md">Security</a></li><li><a href="${REPO}/blob/main/LICENSE">MIT license</a></li></ul></div>
</div><p class="ha-footer__bottom">Made by <a href="https://github.com/originlabsbr" rel="noopener">Origin Labs</a>. MIT licensed. Copyright 2026 Origin Labs.</p></div></footer>`;
}

const searchDialog = `<dialog class="ha-dialog ha-dialog--md doc-search" id="search" aria-label="Search the documentation"><div class="doc-search__box"><label class="ha-visually-hidden" for="search-input">Search the documentation</label><input id="search-input" class="ha-input" type="search" placeholder="Search pages and headings" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="search-results" aria-autocomplete="list"><button type="button" class="ha-icon-button ha-icon-button--sm ha-icon-button--plain" data-ha-dialog-close aria-label="Close search">${icons.close}</button></div><ul class="doc-search__results" id="search-results" role="listbox" aria-label="Results"></ul><p class="doc-search__hint ha-caption" aria-live="polite"><span data-search-status>Type to search.</span></p></dialog>`;

export function head(ctx, page) {
  const url = SITE + page.path;
  const title = page.path === '/' ? page.title : `${page.title} | Halora`;
  const desc = esc(page.description);
  const ld = page.path === '/'
    ? { '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE + '/', name: 'Halora', description: page.description, publisher: { '@type': 'Organization', name: 'Origin Labs', url: 'https://github.com/originlabsbr' } },
        { '@type': 'SoftwareSourceCode', name: 'Halora', description: page.description, codeRepository: REPO, license: 'https://opensource.org/licenses/MIT', programmingLanguage: ['CSS', 'JavaScript'], version: ctx.version, author: { '@type': 'Organization', name: 'Origin Labs' } },
      ] }
    : { '@context': 'https://schema.org', '@type': 'TechArticle', headline: page.title, description: page.description, url, inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'Halora', url: SITE + '/' }, publisher: { '@type': 'Organization', name: 'Origin Labs' } };
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#fafaf9" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="${page.path === '/' ? 'website' : 'article'}">
<meta property="og:site_name" content="Halora">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Halora, a design system for the web, with a glowing ring mark on a dark background">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${SITE}/og.png">
<script src="/assets/${ctx.assets.init}"></script>
<link rel="preload" href="/assets/${ctx.assets.fontInter}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/${ctx.assets.css}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
}

export function shell(ctx, page, inner, { docs = true, bodyClass = '' } = {}) {
  return `${head(ctx, page)}
<body class="${bodyClass}">
${sprite}
<a class="ha-skip-link" href="#main">Skip to content</a>
<div class="ha-page-lights" aria-hidden="true"></div>
${page.particles ? '<canvas class="ha-particles" aria-hidden="true"></canvas>' : ''}
${header(ctx, { docs })}
${inner}
${footer(ctx)}
${searchDialog}
<div class="ha-visually-hidden" role="status" aria-live="polite" data-announce></div>
<script type="module" src="/assets/${ctx.assets.js}"></script>
</body>
</html>
`;
}
