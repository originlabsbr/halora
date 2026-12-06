# Changelog

All notable changes to Halora are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-06

First release. Halora consolidates the design code that was duplicated across the five Origin Labs sites.

### Added

- Design tokens as `--ha-*` custom properties for light and dark, with `tokens.json`, TypeScript token names, and a Tailwind preset (CommonJS and ESM).
- The Origin brand as the default (near-black and warm white, deep orange fills with white content) and the Gabarito brand (lime fills with dark ink, violet glow, Plus Jakarta Sans).
- A base layer: reset, typography defaults, focus ring, selection, scrollbar, reduced-motion handling, skip link, visually hidden helper, and container.
- Components: button and icon button, button group, header pill, theme toggle, segmented switch, pause-motion switch, card, card grid, chip, tag, status badge, section heading, stat tile, icon tile, meta list, footer, dialog, page lights, glow, divider, link, input, key cap, code, and prose.
- Behaviors as ES modules and as one `window.Halora` bundle: theme with a configurable storage key and a pre-paint snippet, scroll reveal, header scroll state, pause-motion switch, dialog helpers with hash deep links, and optional particles.
- A contrast gate that checks every text and background pair in both themes and both brands, unit tests for the behaviors, a size budget, and a text check for em dashes.
- A documentation site with a live preview, a docs layout with search, a table of contents and previous and next links, token swatches with live contrast ratios, and a page for every component and behavior.
- Versioned CDN paths under `/cdn/halora@<version>/` and `/cdn/halora@latest/`.
- A Docker image for the site on nginx-unprivileged, and GitHub Actions for CI, image publishing, and releases.

[Unreleased]: https://github.com/originlabsbr/halora/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/originlabsbr/halora/releases/tag/v0.1.0
