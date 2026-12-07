# Architecture

Halora is one package with three layers. Each layer works without the next.

```
tokens/index.mjs  ->  tokens.css, brands/*.css, bundles/*, tokens.json, tokens.d.ts, tailwind-preset.*
src/css/          ->  base.css, components/*.css, components.css, halora.css, halora.min.css
src/js/           ->  js/*.js (ESM, one file per module), halora.iife.js, theme-init.js
site/             ->  the documentation site (static HTML, built from the package sources)
```

## Source of truth

`tokens/index.mjs` holds every token. Structure tokens (type, space, radius, motion, z-index, breakpoints, containers) are shared. Color tokens are defined per brand and theme, and every brand defines the same names for light and dark. `scripts/lib.mjs` turns them into CSS, `scripts/build.mjs` writes `dist/`.

## CSS rules

- All CSS is in `@layer ha-tokens, ha-base, ha-components`. Consumer CSS outside layers wins.
- Theme selectors: `:root, [data-theme="light"]` for light, `@media (prefers-color-scheme: dark) { :root:not([data-theme]) }` for dark without JavaScript, and `[data-theme="dark"]`.
- Brand selectors are `[data-brand="id"]`, with the dark variant `[data-brand="id"][data-theme="dark"]` and a media variant for the no-attribute case. A brand file always defines the complete set, so a brand never leaks values from another theme.
- A scope element (previews, embeds) must carry both `data-theme` and `data-brand`.
- Components use only `--ha-*` tokens. A test fails when a stylesheet uses a token that does not exist.

## JavaScript rules

- No dependencies, no side effects on import, safe on the server.
- Behaviors share `env.js` for guards. `motion.js` is the single answer to "may things move": reveal and particles ask it.
- Modules are built one file at a time with esbuild minify, so imports stay relative and tree-shakeable. `halora.iife.js` is a bundle of `index.js` exposed as `window.Halora`.
- Events: `ha:themechange` and `ha:motionchange` on `document`.

## Build output

Output is deterministic: no timestamps, sorted file lists, content-hashed site assets.

## The site

`scripts/build-site.mjs` renders every page to static HTML. It imports the package sources, so the site dogfoods the code it documents. Pages live in `site/pages/`, helpers in `site/lib/`, the client script in `site/client/main.js`, and site-only CSS in `site/css/site.css`. The output also serves the built package under `/cdn/halora@<version>/` and `/cdn/halora@latest/`.

## Quality gates

| Gate | Where |
|---|---|
| Unit tests for theme resolution, reveal rules, dialog helpers, particle scaling | `test/*.test.mjs` |
| Contrast over every token pair, both themes, every brand | `test/tokens.test.mjs` |
| Size budget (CSS under 20 kB, JS under 8 kB gzipped) | `scripts/check-size.mjs` |
| No em dashes, no AI attribution text | `scripts/check-text.mjs` |
| Every page renders with no console errors and no overflow at 320px | `scripts/check-site.mjs` |
| axe on every page, both themes, every brand | `scripts/a11y.mjs` |
