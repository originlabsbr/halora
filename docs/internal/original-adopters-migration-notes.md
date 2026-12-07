# Migration notes for the original adopters

> Internal record from the 0.1 migration of the first five sites. It is not needed to use Halora. For upgrading to 0.2, see the "Upgrading to 0.2" page of the documentation site.

Read this before moving a site to Halora. It lists, per site, which local classes and variables map to which Halora ones, where the sites disagreed and which value Halora picked, and what will change visually on purpose.

Rules for every migration:

- Replace the local token block with `@originlabsbr/halora/css` (or the CDN file). Keep the site's existing storage key.
- Set `data-theme` before paint with `themeInitScript({ storageKey })` or `theme-init.js`. Keep the two `theme-color` metas and `color-scheme`.
- Halora CSS lives in cascade layers. Your own unlayered CSS always wins over it, so leftover local rules keep working while you delete them one by one.
- Prefer deleting local code over keeping both. Visual diffs should come only from the intended fixes listed below.
- Do not change routes, i18n, analytics, comments, RSS, tests, CI, or Dockerfiles as part of the migration.

## Where the sites disagreed, and what Halora picked

| Topic | Disagreement | Halora value |
|---|---|---|
| Variable prefix | Every site used bare names (`--canvas`, `--text`) | `--ha-*`. Map with the tables below, or alias locally during the transition (`--canvas: var(--ha-canvas)`). |
| Header glass alpha | portfolio `--pill-bg` .78 dark, Origin landing `--header-glass` .85 dark | `.85` dark, `.94` light |
| Card and button shadows | portfolio and HomeLab put a 1px ring in the shadow, Origin landing adds a `border` | Ring in the shadow, no border. Remove local `border: 1px solid var(--card-border)` on cards. |
| Glass names | portfolio `--glass` (buttons) and `--card-bg` (cards), Origin `--glass` (both), blog and Gabarito `--glass-layer` | `--ha-raised` for buttons, pills and controls. `--ha-glass` for card backgrounds. |
| Eyebrow | portfolio mono, no uppercase, .02em. Origin mono, uppercase, .12em. Gabarito sans 14px. | Mono, uppercase, .12em. Use `ha-eyebrow--plain` for the portfolio look. Gabarito's sans eyebrow becomes the mono one. |
| Section rhythm | landing pages `clamp(112px,14vw,160px)`, portfolio `clamp(72px,10vw,128px)`, blog tighter | `--ha-section` (landing) and `--ha-section-tight` (`clamp(56px,8vw,88px)`). Portfolio sections can set `padding-top: clamp(72px, 10vw, 128px)` locally if they must keep 72 to 128. |
| Display size | portfolio `clamp(42px,7vw,72px)`, Origin h1 `clamp(3rem,10vw,5.75rem)`, Gabarito `clamp(42px,6.4vw,64px)` | `--ha-text-display: clamp(2.75rem, 9.5vw, 5.75rem)`. For a calmer hero use `--ha-text-h1`. |
| Lede size | portfolio 19px, Origin 1.125rem, Gabarito 17px | `clamp(1.125rem, 1.6vw, 1.25rem)` (18px or more, per the contract) |
| Radius | cards 18px to 28px | `--ha-radius-card` 24px. Gabarito cards that were 28px lose 4px. |
| Reveal classes | Origin `[data-reveal]` + `is-visible` + `no-transition`, Gabarito `.rv` + `vis` + `sem-transicao` + `reveal-on`, HomeLab `.reveal` + `in` | `.ha-reveal`, `is-visible`, `is-instant`, root flag `ha-reveal-on`. Options let you keep your own selector and classes. |
| Pause switch | Gabarito `data-pausar`, label text swaps | `data-ha-motion-toggle`, constant label, `aria-pressed` carries the state |
| Scrolled header class | portfolio, HomeLab, Origin `is-scrolled`, Gabarito `rolou` | `is-scrolled` |
| Mobile meta rows | portfolio stacked the icon above the text under 520px | Never stacked (v4 rule 1). This is an intended fix. |
| Focus ring | portfolio `--accent`, Origin `--ring`, Gabarito `--accent-line` | `--ha-focus-ring` (orange #ff8c42 dark, #c2410c light; lime in Gabarito) |
| Gabarito header glass (dark) | `rgba(255,255,255,.07)` | `rgba(18,18,22,.78)`. The original was unreadable over light content. |

## Token map (Origin family: portfolio, blog, Origin landing, HomeLab)

| Local | Halora |
|---|---|
| `--canvas`, `--surface`, `--surface-2` | `--ha-canvas`, `--ha-surface`, `--ha-surface-2` |
| `--border`, `--border-strong` | `--ha-border`, `--ha-border-strong` |
| `--text`, `--muted`, `--faint` | `--ha-text`, `--ha-muted`, `--ha-faint` |
| `--accent`, `--accent-hover`, `--accent-light` | `--ha-accent`, `--ha-accent-hover`, `--ha-accent-light` (decoration only) |
| `--accent-fill`, `--accent-fill-hover`, `--on-accent` | same names with `--ha-` |
| `--accent-text` | `--ha-accent-text` |
| `--accent-ink` | `--ha-accent-ink` (legacy, text on the saturated accent such as the logo tile) |
| `--ember`, `--glow`, `--teal` | `--ha-ember`, `--ha-glow`, `--ha-teal` |
| `--glass` (portfolio, HomeLab, Origin) | `--ha-raised` |
| `--glass-hover` | `--ha-raised-hover` |
| `--card-bg` | `--ha-glass` |
| `--glass-edge` | `--ha-glass-edge` |
| `--btn-edge` | `--ha-edge` |
| `--header-glass`, `--pill-bg` | `--ha-header-glass` |
| `--shadow-glass` | `--ha-shadow-glass` |
| `--shadow-card` | `--ha-shadow-raised` |
| `--shadow-accent` | `--ha-shadow-accent` |
| `--light-a`, `--light-b`, `--light-c` | `--ha-light-a`, `--ha-light-b`, `--ha-light-c` (now full colors, not alpha numbers) |
| `--hl-from`, `--hl-to` | `--ha-hl-from`, `--ha-hl-to` |
| `--ring` | `--ha-focus-ring` |
| `--ease` | `--ha-ease` |
| `--sans`, `--mono`, `--font-body`, `--font-mono`, `--font-display` | `--ha-font-sans`, `--ha-font-mono`, `--ha-font-display` |
| `--page` | `--ha-container` |
| code colors `--code-*` (blog) | `--ha-code-*` |

## portfolio (mateuseap.com, CRA + TypeScript + Tailwind)

Install the tarball. In `tailwind.config.js` add `presets: [require('@originlabsbr/halora/tailwind-preset')]` and delete the local `colors` and `fontFamily` extensions: the preset keeps the same keys (`canvas`, `surface`, `surface-2`, `line`, `line-strong`, `ink`, `muted`, `faint`, `accent`, `accent.hover`, `accent.light`, `accent.ink`, `accent.text`). New keys: `accent.fill`, `accent.fill-hover`, `accent.on`.

Keep `darkMode: ['class', '[data-theme="dark"]']` (the preset sets the same value). Storage key: `theme`.

| Local | Halora |
|---|---|
| `.page` | `.ha-container` |
| `.page-lights` | `.ha-page-lights` |
| `.particles` and `Particles.tsx` + `particles.ts` | `canvas.ha-particles` and `startParticles()` from `@originlabsbr/halora/particles`. Delete both files. The pure functions are exported under the same names (`particleCount`, `createField`, `advance`, `depthFade`) and the unit tests move to Halora. |
| `.btn` | `.ha-button` |
| `.btn-acc` | `.ha-button--primary` |
| `.btn-glass` | `.ha-button--secondary` |
| `.btn-sm` | `.ha-button--sm` |
| `.icon-btn` | `.ha-icon-button` (`--sm` is 40px, the topbar size) |
| `.topbar`, `.topbar-inner`, `.is-scrolled` | `.ha-header`, `.ha-header__bar`, `.is-scrolled` |
| `.brand` | `.ha-brand` |
| `.nav-links` | `.ha-header__nav` |
| `.topbar-tools` | `.ha-header__actions` |
| `.lang-switch` and its buttons (`aria-pressed`) | `.ha-segmented` and `.ha-segmented__item` |
| ThemeToggle component | Button with `data-ha-theme-toggle` and `.ha-theme-toggle__sun/__moon`. Keep a React wrapper only for the icon markup. |
| `.display`, `.h2`, `.eyebrow`, `.lede` | `.ha-display`, `.ha-h2`, `.ha-eyebrow ha-eyebrow--plain`, `.ha-lede` |
| `.hero-meta` and spans | `.ha-meta` and `.ha-meta__item` (fixes the stacked icon under 520px) |
| `.hero-glow` | `.ha-glow` |
| `.section`, `.section-head` | `.ha-section`, `.ha-section-heading ha-section-heading--center` |
| `.chip` | `.ha-chip` |
| `.card`, `.card-grid`, `.card::before` wash with `--cor` | `.ha-card ha-card--glass ha-card--wash`, `.ha-card-grid`, `--ha-cor` instead of `--cor` |
| `.badge` | `.ha-card__badge` |
| `.status` with `::before` dot | `.ha-badge`, with `--live`, `--challenge`, `--private` |
| `.card .label` | `.ha-tag` |
| `.tags li` | `.ha-tag` |
| `.footer`, `.footer-grid`, `.footer h2`, `.footer-links`, `.footer-bottom` | `.ha-footer`, `__grid`, `__title`, `__links`, `__bottom` |
| `.link-btn` | `.ha-link ha-link--subtle` |
| `.cv-dialog`, `.cv-head`, `.cv-panel` | `.ha-dialog ha-dialog--lg`, `__header`, a flex column in `__body`. Use `initDialogs({ hash: true })` and drop the `useEffect` that calls `showModal`. |
| `.sr-only-focusable` | `.ha-skip-link` |
| `.spinner` | `.ha-button.is-loading` or keep local |

Intended visual changes: icon and label pairs never stack on phones, the header never exceeds 64px on phones, body and label sizes follow the contract, and cards lose their separate ring declarations.

## blog (blog.mateuseap.com, Gatsby 5)

Storage key: `theme`. Replace the `themeScript` in `gatsby-ssr.js` with `themeInitScript({ storageKey: 'theme' })` from `@originlabsbr/halora/theme` (it runs in Node at build time). Import `@originlabsbr/halora/css` in `gatsby-browser.js` before `style.css`.

| Local | Halora |
|---|---|
| `.page` | `.ha-container` |
| `.page-light` | `.ha-page-lights` |
| `.site-header`, `.header-controls` | `.ha-header`, `.ha-header__actions` |
| `.brand`, `.brand-mark`, `.brand-text` | `.ha-brand`, `svg`, `.ha-brand__name` |
| `.theme-toggle` and `.icon-btn` | `.ha-icon-button ha-theme-toggle` with `data-ha-theme-toggle`. `layout.js` can drop its own `localStorage.setItem("theme")` handler for `initTheme()`. |
| `.lang`, `.lang-btn` | `.ha-segmented`, `.ha-segmented__item` |
| `.btn`, `.btn-acc`, `.btn-glass` | `.ha-button`, `--primary`, `--secondary` |
| `.display`, `.h2`, `.lede` | `.ha-display`, `.ha-h2`, `.ha-lede` |
| `.skip-link` | `.ha-skip-link` |
| `.prose` | `.ha-prose` (same 18px, 17px under 600px, 68ch, 1.7) |
| `.token.*`, `.gatsby-highlight`, `--code-*` | Inside `.ha-code` or `.ha-prose pre` the Prism classes are styled already. Wrap `.gatsby-highlight` in `.ha-code`, or keep it and set its background to `var(--ha-code-bg)`. |
| `.post-card`, `.post-list` | `.ha-card ha-card--glass ha-card--interactive` in `.ha-card-grid` with `.ha-card__link` on the title |
| `.site-footer`, `.footer-inner`, `.footer-links` | `.ha-footer`, `__grid`, `__links` |
| `--sans: "Inter Variable"` | Keep your font loading. Set `--ha-font-sans` after Halora if you must keep "Inter Variable" first. |

## originlabs-landing (Vite + React 19)

Storage key: `originlabs-theme`. `public/theme-init.js` can stay (same logic) or be generated with `themeInitScript({ storageKey: 'originlabs-theme' })`. `src/reveal.ts` becomes `startReveal({ selector: '[data-reveal]' })` (keep your markup) or rename to `.ha-reveal`.

| Local | Halora |
|---|---|
| `.wrap` | `.ha-container` |
| `.lights` | `.ha-page-lights` (it had a third teal layer; `--ha-light-c` now holds the third gradient) |
| `.skip-link`, `.visually-hidden` | `.ha-skip-link`, `.ha-visually-hidden` |
| `.site-header`, `.bar`, `.is-scrolled` | `.ha-header`, `.ha-header__bar`, `.is-scrolled` |
| `.wordmark` | `.ha-brand` |
| `.main-nav` | `.ha-header__nav` |
| `.preferences` | `.ha-header__actions` |
| `.language-selector button` (`aria-current="true"`) | `.ha-segmented__item` (`aria-current="true"` is supported) |
| `.theme-toggle` | `.ha-icon-button ha-icon-button--sm ha-theme-toggle` |
| `.button`, `.button-primary`, `.button-secondary` | `.ha-button`, `--primary`, `--secondary` |
| `.actions` | `.ha-button-group` (stacks under 480px, replaces your `flex: 1 1 100%` rule) |
| `.eyebrow`, `.pulse-dot`, `.hl`, `.lede` | `.ha-eyebrow`, `.ha-pulse-dot`, `.ha-hl`, `.ha-lede` |
| `.stat-cell`, `.stat-value`, `.stat-label` | `.ha-stat`, `__value`, `__label`, in `.ha-stat-grid` |
| `.section`, `.section-heading`, `.kicker`, `.section-intro` | `.ha-section`, `.ha-section-heading`, `.ha-eyebrow`, `.ha-lede` |
| `.card`, `.grid`, `.tile`, `.tag` | `.ha-card ha-card--glass ha-card--wash`, `.ha-card-grid`, `.ha-icon-tile`, `.ha-tag` |
| `.step`, `.step-number` | keep local (not in Halora v0.1) or build from `.ha-card` and `.ha-numeral` |
| `.site-footer`, `.footer-inner`, `.legal` | `.ha-footer`, `.ha-footer__grid`, `.ha-footer__bottom` |
| `.reveal` / `.is-visible` / `.no-transition` | `.ha-reveal` / `.is-visible` / `.is-instant` |
| `.orbit-*`, `.report*`, `.showcase`, `.contact` | Site specific, keep |

Intended changes: cards use the ring shadow instead of border plus shadow.

## homelab-landing (static HTML, CSS, JS)

Storage keys: `theme` and `lang` (the language key is not Halora's). No build: load the CDN files.

```html
<link rel="stylesheet" href="https://designsystem.lab.mateuseap.com/cdn/halora@0.1.0/halora.min.css">
<script src="https://designsystem.lab.mateuseap.com/cdn/halora@0.1.0/halora.iife.js" defer></script>
```

Keep the inline pre-paint script (it matches the contract) or swap it for `theme-init.js`. In `app.js` delete `setTheme`, `syncThemeButton`, the scroll handler, and `initReveal`, then call `Halora.theme.initTheme({ labels })` with the strings from your i18n dictionary (call it again after `apply()` when the language changes), `Halora.header.initHeader({ selector: '#topbar' })`, and `Halora.reveal.startReveal({ selector: '.reveal', visibleClass: 'in', instantClass: 'no-transition' })`. Check the CSP: the CDN needs `script-src` and `style-src` entries.

| Local | Halora |
|---|---|
| `.page`, `.page-lights` | `.ha-container`, `.ha-page-lights` |
| `.skip` | `.ha-skip-link` |
| `.topbar`, `.topbar-inner`, `.topbar-tools`, `.nav-links`, `.brand` | `.ha-header`, `.ha-header__bar`, `.ha-header__actions`, `.ha-header__nav`, `.ha-brand` |
| `.icon-btn` | `.ha-icon-button` |
| `.lang-switch`, `.lang-btn` (`aria-pressed`) | `.ha-segmented`, `.ha-segmented__item` (keep `data-lang` and your handler) |
| `.btn`, `.btn-acc`, `.btn-glass` | `.ha-button`, `--primary`, `--secondary` |
| `.hero-actions` | `.ha-button-group ha-button-group--center` |
| `.display`, `.h2`, `.eyebrow`, `.lede` | `.ha-display`, `.ha-h2`, `.ha-eyebrow`, `.ha-lede` |
| `.section`, `.section-head` | `.ha-section`, `.ha-section-heading` |
| `.card`, `.card-grid`, `.card-top`, `.badge`, `.tags` | `.ha-card ha-card--glass`, `.ha-card-grid`, `.ha-card__header`, `.ha-card__badge`, `.ha-tag` |
| `.stats` | `.ha-stat-grid` |
| `.footer`, `.footer-grid`, `.footer-links`, `.footer-brand` | `.ha-footer`, `__grid`, `__links`, `.ha-brand` |
| `.reveal` / `.in` | `.ha-reveal` / `is-visible`, or pass options as above |
| `.diagram`, `.steps`, `.host`, `.note` | Site specific, keep |

The stylesheet ships both brands. HomeLab needs only the default one: use `halora.min.css`.

## gabarito (Vite + vanilla JS, lime brand)

Load the brand bundle so no attribute is needed: `@originlabsbr/halora/bundles/halora.gabarito.min.css` (or set `data-brand="gabarito"` on `<html>` with the main bundle plus `brands/gabarito.css`). Storage key: `gabarito-theme`. Gabarito is Brazilian Portuguese for users; Halora's labels are English by default, so pass labels to `initTheme({ labels })` and do not rely on the English defaults.

Gabarito already had the light theme and mechanics. The migration mostly renames:

| Local | Halora |
|---|---|
| `--canvas` ... `--text`, `--muted`, `--faint` | `--ha-*` with the same name |
| `--text-strong` | `--ha-text-strong` |
| `--accent` (fill) | `--ha-accent-fill`. `--ha-accent` is the same lime and decorative. |
| `--accent-hover` | `--ha-accent-fill-hover` |
| `--accent-ink` | `--ha-on-accent` |
| `--accent-text`, `--accent-line` | `--ha-accent-text`, `--ha-focus-ring` |
| `--accent-wash` | `--ha-ember` |
| `--glass-layer`, `--raised`, `--raised-hover`, `--sunken` | `--ha-glass` / `--ha-raised`, `--ha-raised-hover`, `--ha-sunken` |
| `--shadow-glass`, `--shadow-accent`, `--shadow-window` | `--ha-shadow-glass`, `--ha-shadow-accent`, `--ha-shadow-overlay` |
| `--danger` | `--ha-danger` |
| `--glow`, `--halo-a`, `--halo-b`, `--light-a`, `--light-b` | `--ha-glow`, `--ha-halo`, `--ha-halo-soft`, `--ha-light-a`, `--ha-light-b` |
| `--scrim`, `--modal-bg` | `--ha-scrim`, dialog surface (the dialog is opaque by construction) |
| `--sans`, `--mono` | `--ha-font-sans`, `--ha-font-mono` |
| `--page` | `--ha-container` |
| `--heat-*`, `--tl-*`, `--contour`, `--logo-ink`, `--aside-bg`, `--item-*`, `--accent-dim` | Product specific, keep locally (built on `--ha-*` where possible) |

| Local | Halora |
|---|---|
| `.page` | `.ha-container` |
| `.page-light` | `.ha-page-lights` |
| `.sr` | `.ha-visually-hidden` |
| `.btn`, `.btn-acc`, `.btn-glass`, `.btn-sm` | `.ha-button`, `--primary`, `--secondary`, `--sm` |
| `.topo`, `.rolou`, `.barra` | `.ha-header`, `.is-scrolled`, `.ha-header__bar` |
| `.marca` | `.ha-brand` |
| `.topo nav` | `.ha-header__nav` |
| `.tema-toggle` | `.ha-icon-button ha-theme-toggle` |
| `.pausar` and `data-pausar` | `.ha-motion-toggle` and `data-ha-motion-toggle` |
| `.display`, `.h2`, `.eyebrow`, `.lede`, `.small` | `.ha-display`, `.ha-h2`, `.ha-eyebrow ha-eyebrow--plain`, `.ha-lede`, `.ha-caption` |
| `.sec`, `.sec-head` | `.ha-section`, `.ha-section-heading` |
| `.pill`, `.chips` | `.ha-chip`, `.ha-chip-list` |
| `.provas` grid, `.prova-card` with subgrid and `--cor` | `.ha-card-grid ha-card-grid--rows` with `--ha-card-rows: 5`, `.ha-card ha-card--glass ha-card--wash`, `--ha-cor` |
| `.selo-prova` | `.ha-card__badge` or keep (it has product text inside) |
| `.modal` | `.ha-dialog` |
| `.rv`, `vis`, `sem-transicao`, `reveal-on` | `.ha-reveal`, `is-visible`, `is-instant`, `ha-reveal-on`. `src/reveal.js` becomes `startReveal({ selector: '.rv', visibleClass: 'vis', instantClass: 'sem-transicao' })`. Note the root class is now `ha-reveal-on`, so update the CSS selector `html.reveal-on .rv` to `html.ha-reveal-on .rv`, or use the Halora class names. |
| `.marquee`, `.mascote`, `.janela`, `.app`, `.questao`, `.sim-*`, `.timer`, ... | Product specific, keep |

Intended changes: the eyebrow becomes mono and uppercase, the dark header glass is a more opaque tint, and card radii are 24px.
