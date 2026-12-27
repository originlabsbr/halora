# Changelog

All notable changes to Halora are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Security

- The documentation site runs on a current nginx without known vulnerabilities. The package itself does not change.

## [0.4.1] - 2026-12-10

### Fixed

- The close icon of the header menu button is centered. It was a block box, so the SVG sat on the text baseline about 4px above the middle; it is now a grid like the open icon.

### Changed

- On wide screens, `html` scroll padding is 84px, so an in-page jump leaves the heading 12px under the header pill and the section fills more of the view. Phones keep 92px (24px under the pill).
- `/cdn/halora@0.4.0/` is archived byte for byte.

## [0.4.0] - 2026-12-08

### Added

- Header menu for phones: a `ha-header__menu-button` in the actions opens `ha-header__panel`, a glass panel under the header with `ha-header__panel-links` (48px rows) and an optional `ha-header__panel-actions` row. Shown below 900px, where the inline nav hides. `initHeader` wires it (Escape returns focus, outside or link click closes, it closes past 900px); `initHeaderMenu` wires it alone.
- Anchors land on the heading: `.ha-section[id]` cancels its own top padding with a negative scroll margin, and `.ha-anchor` with `--ha-anchor-pad` does the same for any element. New `anchor-pad` token.
- The docs landing has the header menu, and the docs drawer lists the site links on phones.

### Changed

- `html` scroll padding is 96px (92px on phones), so a jump leaves the heading 24px under the scrolled pill. It was 88px, which with the section padding put headings 130 to 190px down.
- `/cdn/halora@0.3.2/` is archived byte for byte.

## [0.3.2] - 2026-12-08

### Changed

- Ambient light is balanced between 0.2 and 0.3: the aurora stays, with about half of the added intensity. Light tokens sit halfway between the two releases, and a new `lights-strength` token (0.66 light, 0.62 dark) sets the overall presence of the page lights. Measured glow energy on the landing is within 7% of the midpoint at 390 and 1440 wide in both themes.

### Added

- `lights-strength` token.
- `/cdn/halora@0.3.1/` is archived byte for byte.

## [0.3.1] - 2026-12-08

### Fixed

- Header pill: actions sat closer to the right edge of the pill than to its top and bottom (4px against 6px on phones), so the buttons on the right looked off-center. The pill is 60px, every header action is 44px, and the pill keeps 8px on the top, bottom, and right at every width. No overflow at 320px.

### Added

- `/cdn/halora@0.3.0/` stays byte for byte for pages that pin it with SRI.

## [0.3.0] - 2026-12-08

A more present, modern ambient light, and a calmer particle field on phones.

### Changed

- Page lights are now an aurora: one fixed layer with two light fields that drift slowly (transform only, on the compositor), a fine film grain that dithers the gradients so no banding ring shows, and stronger light tokens in every brand. Reduced motion and the pause switch hold it still. Being fixed and full viewport, it is never cut where one section meets the next.
- Halo (`.ha-glow`): stronger warm core with a soft cool edge.
- Light theme `accent-text` is `#a8360a` (was `#c2410c`), so orange text also passes AA over the brightest point of the glow.
- `light-a`, `light-b`, `halo`, and `halo-soft` are stronger in every brand, tuned so text, muted, and accent text keep 4.5:1 over the glow peak.

### Fixed

- Particles on phones: the canvas is sized to the large viewport (`100lvh`), so the address bar showing or hiding no longer stretches or redraws the field. Scroll parallax is eased and limited to 5% of the scroll for the nearest particles (it was up to about 50%), and the field draws at the display rate while the page scrolls.

### Added

- Contrast gate: text, muted, and accent text are checked over the glow peak (halo core over the top light field) for every brand and theme.
- `isToolbarResize()` and `scrollShift()` in the particles module, with tests.
- `/cdn/halora@0.2.2/` stays byte for byte for pages that pin it with SRI.

## [0.2.2] - 2026-12-07

### Fixed

- Glows: `.ha-page-lights` and `.ha-glow` get a gaussian softening blur, and on phones the halo is wider than the screen, so the rim where a gradient reaches transparent no longer shows as a ring or a line where the hero ends. `html` clips horizontal overflow so the wider halo never scrolls sideways.
- Header actions: the gap between the language switch and the theme toggle is now 8px at every width (it collapsed to 2px on phones, so the two touched). On narrow screens the segmented control compacts its padding and `ha-header--compact-brand*` hides the brand name, never the gap. Segmented items in the header are 44 by 44px touch targets.
- Glows: the `ha-cta` halo used `closest-side` from a point on the top edge, which has no height, and only three stops. It is now an explicit ellipse with the same eased multi-stop fade as `ha-glow`, ending inside the box. The docs site fades the scoped lights inside clipped cards (the landing preview, the page lights and header demos) with a radial mask, so the card edge no longer cuts them on phones.
- Docs: the page lights page lists the rules for edge-free light: prefer the one fixed layer, no clipping ancestor, no opaque later section painting over a glow, no stacking context that lifts a later background above it.
- Docs: the landing version line now sits 24px below the install command and wraps balanced. It reads the version from `package.json` at build time.

### Added

- `ha-media--bare`: shows a logo in its natural shape with no plate, ring, padding, or clipping, `object-fit: contain` in a fixed size box. Recommended for app icons; keep the framed media for favicons and wordmarks.
- `ha-meta--nowrap`: each meta item stays on one line (icon and label), and the list wraps between items.
- `ha-meta__long` and `ha-meta__short`: a label pair that swaps below 480px.
- Docs: a gallery of bare logos, a "stay on one line" section for the meta list, and the rules for edge-free light on the page lights page.

### Changed

- The site keeps serving `/cdn/halora@0.2.1/` byte for byte (frozen under `cdn-archive/halora@0.2.1/`), so pages that pin it with SRI keep working.

## [0.2.1] - 2026-12-07

### Fixed

- Theme toggle: bare `<svg class="ha-theme-toggle__sun">` and `__moon` icons showed both at once, because the sizing rule also set `display: block` with equal specificity. Sizing and visibility are now separate rules, so bare svg icons and span wrappers both show one icon.

### Changed

- The site keeps serving `/cdn/halora@0.2.0/` byte for byte, so pages that pin it with SRI keep working.

## [0.2.0] - 2026-12-07

Halora becomes a general purpose design system, decoupled from the sites that first used it.

### Added

- Components: input, textarea, select, checkbox, radio, switch, field, input group, form layout; alert and callout, toast (with a helper), progress, spinner, skeleton, empty state; tabs and code tabs, breadcrumb, pagination, segmented control (with a radio variant), sidebar nav, dropdown menu, link with arrow; table (zebra, hover, compact, stacked on phones), avatar and avatar group, soft, outline, and solid badges with tones, tooltip, accordion, list, timeline, description list; a media frame for any logo or icon; stack, cluster, grid, container sizes, aspect ratio, and divider variants; hero, feature grid, step card, pricing card, testimonial, CTA banner, logo cloud, and FAQ.
- Behaviors: tabs (roving tabindex), menu (arrows, type-ahead, Escape), tooltip (aria-describedby, Escape), toast, a `scroller` option for the header behavior, and optional pointer parallax for particles.
- Example brands: ocean, forest (dark ink on the accent), and mono, plus `brand-template.css` and the `halora-check-brand` command that runs the contrast gate on your own brand file.
- Tokens: `info` and `warning` colors and a `popover` z-index.
- Small pieces adopters had built locally: `ha-stat--compact`, `ha-card-grid--center`, `ha-step`, list resets for `ul.ha-card__footer` and `ha-tag-list`, `ha-brand--mono`, `ha-header--compact-brand`, an icon gap in header links, and `ha-button--collapse-sm` and `--collapse-md`.
- Documentation: a page for every new component and behavior, a rewritten theming page with a template and a recipe, and an "Upgrading to 0.2" page.
- Frozen copies of earlier releases under `cdn-archive/`, so `/cdn/halora@0.1.0/` is served byte for byte as before.
- Package: `typesVersions` for `moduleResolution: node`, a type for the CSS entry points, and the `./halora.css` and `./halora.min.css` aliases.

### Changed

- The default brand is now called `halora`. Its values are unchanged.
- The Tailwind preset sets `corePlugins.preflight` to false, so Tailwind's unlayered reset no longer overrides Halora's layered styles.
- `ha-input` has a 12px radius. Add `ha-input--pill` for the previous round shape.
- The light `success` color is #166534 (was #15803d) so soft badges pass AA.
- Page lights and glows use eased gradients that reach transparent inside their box.
- The `ha-badge--solid` badge no longer shows a dot. Add `ha-badge--dot` for it.
- The size budget is 30 kB of CSS and 12 kB of JavaScript, gzipped.
- The migration notes moved to `docs/internal/`. They are a record for the first adopters.

### Deprecated

- `brands/origin.css` and `data-brand="origin"`. They resolve to the Halora defaults and are removed in 0.3.

### Removed

- The `gabarito` brand and `bundles/halora.gabarito.*`. Recreate it locally from the template. The upgrade page has the values.

### Fixed

- The theme toggle showed both the sun and the moon when the icons were svg children. The rule now has no specificity and supports svg children or spans.
- `ha-card__text` was 15px. It uses the 16px body size.
- A header with a brand name, a segmented language switch, and a theme toggle overflowed at 420px and below. Actions compress first, and `ha-header--compact-brand` hides the name.
- Page lights showed faint banding rings.
- Prism token colors did not apply inside `.ha-prose`.
- On the documentation site, the header page showed two identical states. It now shows the bar and the pill, and a frame that scrolls.
- Internal links to repository files on the contributing page pointed at pages that do not exist.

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

[Unreleased]: https://github.com/originlabsbr/halora/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/originlabsbr/halora/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/originlabsbr/halora/releases/tag/v0.1.0
