<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/halora-logo-dark.svg">
    <img alt="Halora" src="assets/logo/halora-logo-light.svg" height="64">
  </picture>
</p>

<p align="center"><strong>Light, glass, and motion for the web.</strong><br>Tokens, components, and accessible behaviors for any stack.</p>

<p align="center">
  <a href="https://github.com/originlabsbr/halora/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/originlabsbr/halora/actions/workflows/ci.yml/badge.svg?branch=develop"></a>
  <a href="CHANGELOG.md"><img alt="version" src="https://img.shields.io/badge/version-0.2.2-c2410c"></a>
  <a href="LICENSE"><img alt="license MIT" src="https://img.shields.io/badge/license-MIT-44403c"></a>
  <img alt="WCAG AA by test" src="https://img.shields.io/badge/WCAG-AA%20by%20test-15803d">
  <img alt="zero runtime dependencies" src="https://img.shields.io/badge/runtime%20dependencies-0-0c0a09">
</p>

<p align="center"><a href="https://designsystem.lab.mateuseap.com"><img alt="The Halora documentation site, dark theme" src="docs/preview.png" width="860"></a></p>

## What it is

Halora is a framework agnostic design system for the web. It is one small package with three layers that work on their own:

- **Tokens.** Semantic color, type, space, radius, shadow, and motion values as `--ha-*` custom properties, JSON, TypeScript names, and a Tailwind preset. Light and dark are first class. The default brand is Halora, and three example brands (Ocean, Forest, Mono) show how to make your own.
- **CSS components.** Forms, feedback, navigation, data display, a media frame for any logo, layout helpers, and marketing blocks, as plain classes prefixed `ha-`. Every value comes from a token.
- **Behaviors.** Theme, scroll reveal, header, motion switch, dialog, tabs, menus, tooltips, toasts, and optional particles. Zero dependencies, ES modules plus one `window.Halora` bundle for static sites.

All the CSS is about 14 kB gzipped and all the JavaScript about 8 kB. Every text and background pair is checked against WCAG AA in both themes and every shipped brand on every CI run.

Documentation, live demos, and the token reference: **https://designsystem.lab.mateuseap.com**

## Install

Halora is distributed as a tarball on each GitHub release. The npm registry package `@originlabsbr/halora` will follow.

```bash
npm install https://github.com/originlabsbr/halora/releases/download/v0.2.2/originlabsbr-halora-0.2.2.tgz
```

## Quick start

### Any bundler

```js
import '@originlabsbr/halora/css';
import { initTheme } from '@originlabsbr/halora/theme';

initTheme({ storageKey: 'theme' });
```

Set the theme before first paint by inlining `themeInitScript({ storageKey: 'theme' })` in the head, or serve `@originlabsbr/halora/theme-init`.

### Static HTML (no build)

```html
<link rel="stylesheet" href="https://designsystem.lab.mateuseap.com/cdn/halora@0.2.2/halora.min.css">
<script src="https://designsystem.lab.mateuseap.com/cdn/halora@0.2.2/halora.iife.js" defer></script>
<script>addEventListener('DOMContentLoaded', function () { Halora.init(); });</script>

<a class="ha-button ha-button--primary" href="#start">Get started</a>
```

### Tailwind CSS 3

The preset turns off Tailwind's preflight, because Halora's own reset is layered and an unlayered preflight would override it. Import Halora's CSS once.

```js
// tailwind.config.js
module.exports = {
  presets: [require('@originlabsbr/halora/tailwind-preset')],
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
};
```

### React, Gatsby, Vite

Import the CSS once at the root and call the behaviors from an effect. There are no framework wrappers yet. The CSS and JavaScript are designed so thin ones can be added later.

### Brands

```html
<html lang="en" data-theme="dark" data-brand="ocean">
```

Load `brands/ocean.css` (or `forest.css`, `mono.css`) after the main stylesheet, or load `bundles/halora.ocean.min.css` to make it the default. To make your own, copy `brand-template.css`, edit the values, and run `npx halora-check-brand ./acme.css`. See the theming page of the documentation.

## What is in the package

| Path | Contents |
|---|---|
| `@originlabsbr/halora/css` | Tokens, base, and every component (Origin brand) |
| `/tokens.css`, `/base.css`, `/components.css`, `/components/*` | Layers one at a time |
| `/brands/*`, `/bundles/*`, `/brand-template.css` | Example brands, full per-brand bundles, and a template for your own |
| `/theme`, `/reveal`, `/header`, `/motion`, `/dialog`, `/particles`, `/tabs`, `/menu`, `/tooltip`, `/toast` | Behavior modules |
| `halora-check-brand` | Contrast checker for your own brand file |
| `/iife`, `/theme-init` | `window.Halora` bundle and the pre-paint snippet |
| `/tokens`, `/tokens.json` | Token names, values, and types |
| `/tailwind-preset` | CommonJS and ESM presets |

## Develop

```bash
npm ci
npm test            # unit tests and the contrast gate
npm run build       # dist/
npm run size        # gzip budget
npm run build:site  # the documentation site into site-dist/
npm run serve       # preview at http://localhost:4173
```

The site image is built with `docker build -t halora-site .` and serves on port 8080 with a health check at `/healthz`.

See [CONTRIBUTING.md](CONTRIBUTING.md), [docs/architecture.md](docs/architecture.md), [docs/release-process.md](docs/release-process.md), and the upgrade guide on the documentation site. Security reports go through [SECURITY.md](SECURITY.md).

## Showcase

A few sites built with Halora, on different stacks: [mateuseap.com](https://www.mateuseap.com), [blog.mateuseap.com](https://blog.mateuseap.com), [originlabs.lab.mateuseap.com](https://originlabs.lab.mateuseap.com), [homelab.mateuseap.com](https://homelab.mateuseap.com), and [gabarito.lab.mateuseap.com](https://gabarito.lab.mateuseap.com).

## License

MIT. Made by Origin Labs.
