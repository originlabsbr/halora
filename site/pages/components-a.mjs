import { a11yList, callout, code, demo, doDont, h2, h3, ic, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';
import { mark } from '../lib/layout.mjs';

const arrow = icons.arrow;
const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/components-a.mjs';

export function componentsA() {
  return [
    {
      key: 'button',
      title: 'Button',
      description: 'Pill buttons in primary, secondary, ghost, and icon-only variants with sizes, icons, loading and disabled states, full width, and a mobile-aware button group.',
      lede: 'Pill buttons with one primary look: the accent fill with the matching content color.',
      keywords: 'cta icon loading disabled group block',
      source: SRC,
      body: [
        h2('Variants'),
        demo(`
<button class="ha-button ha-button--primary" type="button">Primary</button>
<button class="ha-button ha-button--secondary" type="button">Secondary</button>
<button class="ha-button ha-button--ghost" type="button">Ghost</button>
<a class="ha-button ha-button--primary" href="#">Link as button</a>`, { note: 'Use <code class="ha-inline-code">&lt;a&gt;</code> for navigation and <code class="ha-inline-code">&lt;button&gt;</code> for actions.' }),
        h2('Sizes'),
        demo(`
<button class="ha-button ha-button--primary ha-button--sm" type="button">Small</button>
<button class="ha-button ha-button--primary" type="button">Medium</button>
<button class="ha-button ha-button--primary ha-button--lg" type="button">Large</button>`),
        p('Medium is 48px tall, small is 40px, and large is 56px. Under 640px small buttons grow to 44px to meet the phone touch target.'),
        h2('With an icon'),
        demo(`
<button class="ha-button ha-button--primary" type="button">Get started ${arrow}</button>
<button class="ha-button ha-button--secondary" type="button">${icons.github} GitHub</button>
<button class="ha-button ha-button--secondary" type="button">${icons.copy} Copy</button>`, { note: 'Any direct <code class="ha-inline-code">svg</code> child, or an element with <code class="ha-inline-code">ha-button__icon</code>, is sized to 17px and never shrinks.' }),
        h2('Icon only'),
        demo(`
<button class="ha-button ha-button--secondary ha-button--icon" type="button" aria-label="Search">${icons.search}</button>
<button class="ha-button ha-button--primary ha-button--icon" type="button" aria-label="Next">${arrow}</button>
<button class="ha-icon-button" type="button" aria-label="Menu">${icons.menu}</button>
<button class="ha-icon-button ha-icon-button--plain" type="button" aria-label="Close">${icons.close}</button>`, { note: 'Icon-only buttons must have an <code class="ha-inline-code">aria-label</code>.' }),
        h2('States'),
        demo(`
<button class="ha-button ha-button--primary is-loading" type="button" aria-busy="true">Saving</button>
<button class="ha-button ha-button--secondary is-loading" type="button" aria-busy="true">Saving</button>
<button class="ha-button ha-button--primary" type="button" disabled>Disabled</button>
<a class="ha-button ha-button--secondary" aria-disabled="true" role="link" href="#">Disabled link</a>`, { note: 'Loading keeps the button width, hides the label, and shows a spinner. Set <code class="ha-inline-code">aria-busy</code> and keep the label in the DOM.' }),
        h2('Full width'),
        demo(`<button class="ha-button ha-button--primary ha-button--block" type="button">Continue</button>`, { stage: 'doc-demo__stage--col' }),
        h2('Button group'),
        p('A group wraps on tablets and stacks on phones. Add <code class="ha-inline-code">ha-button-group--cols</code> for two equal columns under 480px when the labels are short.'),
        demo(`
<div class="ha-button-group">
  <a class="ha-button ha-button--primary" href="#">Start free</a>
  <a class="ha-button ha-button--secondary" href="#">Book a demo</a>
  <a class="ha-button ha-button--secondary" href="#">GitHub</a>
</div>`, { stage: 'doc-demo__stage--col', note: 'Narrow your window below 480px to see the stack.' }),
        h2('Collapse to an icon on phones'),
        p('Put the label in <code class="ha-inline-code">ha-button__label</code> and add <code class="ha-inline-code">ha-button--collapse-sm</code> (480px and below) or <code class="ha-inline-code">ha-button--collapse-md</code> (640px and below). The label is hidden visually but stays in the accessibility tree, and the button becomes a 44px square.'),
        demo(`
<button class="ha-button ha-button--secondary ha-button--collapse-md" type="button">${icons.download}<span class="ha-button__label">Download report</span></button>
<button class="ha-button ha-button--primary ha-button--collapse-md" type="button">${icons.plus}<span class="ha-button__label">New project</span></button>`, { note: 'Narrow your window below 640px: the labels disappear and the buttons become icon-only squares.' }),
        h2('Classes'),
        cls([
          ['ha-button', 'Base button. Always combine with a variant.'],
          ['ha-button--collapse-sm, --collapse-md', 'Hide the .ha-button__label and become a square below 480px or 640px.'],
          ['ha-button--primary, --secondary, --ghost', 'Variants.'],
          ['ha-button--sm, --lg', 'Sizes. Medium is the default.'],
          ['ha-button--icon', 'Square icon-only button.'],
          ['ha-button--block', 'Full width.'],
          ['is-loading, [aria-busy="true"]', 'Loading state.'],
          ['ha-icon-button, --sm, --plain', 'Round icon button with glass or no background.'],
          ['ha-button-group, --center, --cols', 'Layout for several buttons.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'The label and icon of every variant reach 4.5:1. Primary is <code class="ha-inline-code">on-accent</code> on <code class="ha-inline-code">accent-fill</code>, in every brand.',
          'The focus ring follows the pill shape and uses the <code class="ha-inline-code">focus-ring</code> token.',
          'Disabled buttons use <code class="ha-inline-code">disabled</code> or <code class="ha-inline-code">aria-disabled</code>, drop pointer events, and lose hover and press effects.',
          'The press scale is removed under reduced motion.',
        ]),
        doDont(['Use one primary button per view.', 'Write labels as verbs: "Download report".', 'Keep labels on one line.'], ['Pair an accent fill with a text color other than on-accent.', 'Use ghost for the main action.', 'Disable a button without saying why nearby.']),
      ].join('\n'),
    },
    {
      key: 'header',
      title: 'Header',
      description: 'A transparent bar that becomes a floating glass pill on scroll, with brand, navigation, and actions slots, and a mobile layout that never wraps and stays under 64px.',
      lede: 'Transparent at the top, a floating glass pill after you scroll.',
      keywords: 'navbar nav pill sticky brand scroll',
      source: SRC,
      body: [
        h2('Anatomy'),
        p('The header is fixed. <code class="ha-inline-code">ha-header__bar</code> holds a brand, an optional navigation, and an actions group. The <code class="ha-inline-code">header</code> behavior toggles <code class="ha-inline-code">is-scrolled</code> on the root after 24px of scroll.'),
        code('html', `
<header class="ha-header" data-ha-header>
  <div class="ha-header__bar">
    <a class="ha-brand" href="/"><svg width="28" height="28" aria-hidden="true">...</svg><span class="ha-brand__name">Acme</span></a>
    <nav class="ha-header__nav" aria-label="Primary">
      <a href="/docs" aria-current="page">Docs</a>
      <a href="/blog">Blog</a>
    </nav>
    <div class="ha-header__actions">
      <button class="ha-icon-button ha-icon-button--sm ha-theme-toggle" data-ha-theme-toggle aria-label="Switch theme">...</button>
    </div>
  </div>
</header>`),
        h2('The two states'),
        p('The first frame is a header at the top of the page: no background, the bar spans the container. The second is the same markup with <code class="ha-inline-code">is-scrolled</code>: a floating glass pill with a blurred, translucent background, so the page behind it shows through.'),
        `<div class="doc-demo"><div class="doc-demo__stage doc-demo__stage--col dm-header-pair"><figure class="dm-hframe"><figcaption class="dm-hframe__label">At the top (no class)</figcaption><div class="dm-header-box"><div class="ha-page-lights" aria-hidden="true"></div><div class="dm-mock" aria-hidden="true"><span class="dm-mock__title"></span><span class="dm-mock__line"></span><span class="dm-mock__line dm-mock__line--short"></span><div class="dm-mock__cards"><i></i><i></i><i></i></div></div><header class="ha-header"><div class="ha-header__bar"><a class="ha-brand" href="#" aria-label="Acme home">${mark(28)}<span class="ha-brand__name">Acme</span></a><nav class="ha-header__nav" aria-label="Demo navigation, top"><a href="#" aria-current="page">Docs</a><a href="#">Pricing</a><a href="#">Blog</a></nav><div class="ha-header__actions"><a class="ha-button ha-button--primary ha-button--sm" href="#">Sign up</a></div></div></header></div></figure><figure class="dm-hframe"><figcaption class="dm-hframe__label">Scrolled (class is-scrolled)</figcaption><div class="dm-header-box dm-header-box--scrolled"><div class="ha-page-lights" aria-hidden="true"></div><div class="dm-mock" aria-hidden="true"><span class="dm-mock__title"></span><span class="dm-mock__line"></span><span class="dm-mock__line dm-mock__line--short"></span><div class="dm-mock__cards"><i></i><i></i><i></i></div></div><header class="ha-header is-scrolled"><div class="ha-header__bar"><a class="ha-brand" href="#" aria-label="Acme home">${mark(28)}<span class="ha-brand__name">Acme</span></a><nav class="ha-header__nav" aria-label="Demo navigation, scrolled"><a href="#" aria-current="page">Docs</a><a href="#">Pricing</a><a href="#">Blog</a></nav><div class="ha-header__actions"><a class="ha-button ha-button--primary ha-button--sm" href="#">Sign up</a></div></div></header></div></figure></div></div>`,
        h2('Try the real behavior'),
        p('Scroll inside this frame. It runs <code class="ha-inline-code">initHeader</code> with a <code class="ha-inline-code">scroller</code>, so the header turns into the pill after 24px of scroll, exactly as it does on a full page.'),
        `<div class="doc-demo"><div class="doc-demo__stage doc-demo__stage--col"><div class="dm-header-box dm-header-box--live" id="hdr-live"><div class="ha-page-lights" aria-hidden="true"></div><header class="ha-header"><div class="ha-header__bar"><a class="ha-brand" href="#" aria-label="Acme home">${mark(28)}<span class="ha-brand__name">Acme</span></a><nav class="ha-header__nav" aria-label="Demo navigation, live"><a href="#" aria-current="page">Docs</a><a href="#">Pricing</a></nav><div class="ha-header__actions"><a class="ha-button ha-button--primary ha-button--sm" href="#">Sign up</a></div></div></header><div class="dm-scroller" id="hdr-scroller" role="region" tabindex="0" aria-label="Scrollable page preview"><div class="dm-mock dm-mock--tall" aria-hidden="true"><span class="dm-mock__title"></span><span class="dm-mock__line"></span><span class="dm-mock__line dm-mock__line--short"></span><div class="dm-mock__cards"><i></i><i></i><i></i></div><span class="dm-mock__line"></span><span class="dm-mock__line dm-mock__line--short"></span><div class="dm-mock__cards"><i></i><i></i><i></i></div><span class="dm-mock__line"></span><span class="dm-mock__line"></span></div></div></div></div><p class="doc-demo__note">Scroll the frame above. The header changes after 24px.</p></div>`,
        h2('Behavior'),
        code('js', `
import { initHeader } from '@originlabsbr/halora/header';

const stop = initHeader({ selector: '.ha-header', threshold: 24, className: 'is-scrolled' });

// an element that scrolls instead of the window
initHeader({ scroller: '#app-scroll' });`),
        h2('Mobile'),
        a11yList([
          'Under 640px the bar is 64px, the scrolled pill is 56px plus 8px of padding, so the header never exceeds 64px.',
          'The navigation is hidden below 900px. Add the header menu (below) so its links, and any action that does not fit, stay one tap away. Do not let links wrap into a second row.',
          'At 420px and below the actions compress first (smaller gaps and padding). Add <code class="ha-inline-code">ha-header--compact-brand</code> to the header to hide the brand name visually at 480px and below, or <code class="ha-inline-code">ha-header--compact-brand-md</code> at 640px and below. The name stays in the accessibility tree.',
          'A brand, a segmented language switch, and a theme toggle fit at 320px with the compact modifier.',
          'The blur radius drops on phones to keep scrolling smooth.',
        ]),
        h2('Mobile menu'),
        p('Below 900px the inline navigation hides and a menu button appears in the actions. It opens a glass panel under the header with the primary links and any action buttons that do not fit on a phone. The <code class="ha-inline-code">header</code> behavior wires it: Escape closes it and returns focus to the button, a click outside or on a link closes it, and it closes when the window grows past 900px. Try it on this page at a phone width.'),
        code('html', `
<div class="ha-header__actions">
  <!-- theme toggle, language switch... -->
  <button class="ha-icon-button ha-header__menu-button" type="button" data-ha-header-menu
          aria-controls="site-menu" aria-expanded="false" aria-label="Open menu" data-label-close="Close menu">
    <span class="ha-header__menu-open"><svg aria-hidden="true">...</svg></span>
    <span class="ha-header__menu-close"><svg aria-hidden="true">...</svg></span>
  </button>
</div>
</div><!-- /.ha-header__bar -->
<nav class="ha-header__panel" id="site-menu" aria-label="Menu" hidden>
  <ul class="ha-header__panel-links" role="list">
    <li><a href="#features">Features</a></li>
    <li><a href="/blog">Blog</a></li>
  </ul>
  <div class="ha-header__panel-actions">
    <a class="ha-button ha-button--primary" href="/signup">Sign up</a>
  </div>
</nav>`),
        h2('Anchors'),
        p(`In-page links land the target heading 12px under the pill on wide screens and 24px under it on phones. <code class="ha-inline-code">html</code> has a scroll padding of 84px (92px on phones), and a <code class="ha-inline-code">.ha-section</code> with an id cancels its own top padding with a negative scroll margin, so the jump shows the heading, not the empty space above it. For any other element with a top padding, add <code class="ha-inline-code">ha-anchor</code> and set ${ic('--ha-anchor-pad')} to that padding.`),
        cls([
          ['ha-header', 'Fixed root. Add is-scrolled for the pill.'],
          ['ha-header__bar', 'The visible bar or pill.'],
          ['ha-brand, ha-brand__name, ha-brand--mono', 'Logo and name link. --mono sets the name in the mono face with a single-color mark.'],
          ['ha-header--compact-brand, --compact-brand-md', 'Hide the brand name visually below 480px or 640px.'],
          ['ha-header__nav', 'Navigation links, with an optional svg icon before the label (8px gap). aria-current marks the page.'],
          ['ha-header__actions', 'Buttons on the right.'],
          ['ha-header__menu-button, __menu-open, __menu-close', 'Menu toggle shown below 900px, with the two icons it swaps.'],
          ['ha-header__panel, __panel-links, __panel-actions', 'The panel under the header, its link list, and an optional row of full-width actions.'],
          ['ha-section[id], ha-anchor', 'Anchor targets that land on their heading instead of their top padding.'],
        ]),
        callout('tip', `<p>The header is fixed, so give your first section top padding of at least ${ic('var(--ha-header-height)')} plus the pill offset. It adds no layout shift when it changes state.</p>`),
      ].join('\n'),
    },
    {
      key: 'toggles',
      title: 'Theme, language, and motion switches',
      nav: 'Switches',
      description: 'The theme toggle, the segmented language and brand switch, and the pause-motion switch, with markup and accessibility notes.',
      lede: 'Three small controls for a site header: theme, language, and pause motion.',
      keywords: 'theme toggle dark mode language switch segmented pause animations motion',
      source: SRC,
      body: [
        h2('Theme toggle'),
        p(`Both icons are in the markup. CSS shows the sun in dark theme (the action is "switch to light") and the moon in light theme. The ${ic('theme')} behavior keeps the <code class="ha-inline-code">aria-label</code> in sync.`),
        demo(`
<button type="button" class="ha-icon-button ha-theme-toggle" data-ha-theme-toggle aria-label="Switch theme">
  <span class="ha-theme-toggle__sun">${icons.sun}</span>
  <span class="ha-theme-toggle__moon">${icons.moon}</span>
</button>`, { stage: 'doc-demo__stage--center', note: 'This toggle is live: it changes the theme of this page.' }),
        h2('Segmented switch'),
        p('A pill of options for languages or brands. The active option uses the primary fill. Use <code class="ha-inline-code">aria-pressed</code> for toggle semantics, or <code class="ha-inline-code">aria-current="true"</code> for a language list.'),
        demo(`
<div class="ha-segmented" role="group" aria-label="Language">
  <button type="button" class="ha-segmented__item" aria-pressed="true" lang="en">EN</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false" lang="pt-BR">PT</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false" lang="es">ES</button>
</div>

<div class="ha-segmented ha-segmented--sans" role="group" aria-label="Billing">
  <button type="button" class="ha-segmented__item" aria-pressed="true">Monthly</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false">Yearly</button>
</div>`, { stage: 'doc-demo__stage--center', note: 'The mono variant suits short codes. The sans variant suits words.' }),
        h2('Pause-motion switch'),
        p(`A visible control for auto-moving content. It sets ${ic('data-motion="off"')} on the root, which the CSS and every behavior respect. The label stays the same and <code class="ha-inline-code">aria-pressed="true"</code> means paused.`),
        demo(`
<button type="button" class="ha-motion-toggle" data-ha-motion-toggle aria-pressed="false">
  <span class="ha-motion-toggle__pause">${icons.pause}</span>
  <span class="ha-motion-toggle__play">${icons.play}</span>
  Pause animations
</button>`, { stage: 'doc-demo__stage--center', note: 'Live. It is also in the footer of this page.' }),
        callout('note', '<p>Place the pause switch at least 24px away from the content it controls and from the next section, as the v3 contract requires for foreground auto-moving content such as marquees and carousels.</p>'),
        h2('Accessibility'),
        a11yList([
          'All three are real buttons with visible focus and 40px targets, 44px on phones.',
          'The theme toggle label names the action, not the state.',
          'Active segmented items are marked by <code class="ha-inline-code">aria-pressed</code> as well as color.',
        ]),
      ].join('\n'),
    },
    {
      key: 'card',
      title: 'Card',
      description: 'Surface and glass cards with a corner color wash driven by --ha-cor, interactive hover and focus-within, and equal-height grids with a subgrid enhancement.',
      lede: 'Glass surfaces with an optional wash of the item’s own color.',
      keywords: 'glass wash grid subgrid interactive project card equal height cor',
      source: SRC,
      body: [
        h2('Surface and glass'),
        demo(`
<article class="ha-card dm-card">
  <h3 class="ha-card__title">Surface card</h3>
  <p class="ha-card__text">A solid surface. In dark theme it is the near-black surface token, in light it is white with a visible edge.</p>
</article>
<article class="ha-card ha-card--glass dm-card">
  <h3 class="ha-card__title">Glass card</h3>
  <p class="ha-card__text">A translucent layer with a blur behind it, from the glass token.</p>
</article>`),
        h2('Corner color wash'),
        p(`Set ${ic('--ha-cor')} on the card to its own color. The wash, the badge, and the status dot all follow it.`),
        demo(`
<article class="ha-card ha-card--glass ha-card--wash dm-card" style="--ha-cor:#14b8a6">
  <div class="ha-card__header">
    <span class="ha-icon-tile">${icons.server}</span>
    <div><h3 class="ha-card__title">Infrastructure</h3><span class="ha-badge ha-badge--success">Operational</span></div>
  </div>
  <p class="ha-card__text">Servers, queues, and databases, with alerts that wake the right person.</p>
  <ul class="ha-card__footer" role="list"><li class="ha-tag">Kubernetes</li><li class="ha-tag">Postgres</li></ul>
</article>
<article class="ha-card ha-card--glass ha-card--wash dm-card" style="--ha-cor:#ff4d00">
  <div class="ha-card__header">
    <span class="ha-icon-tile">${icons.code}</span>
    <div><h3 class="ha-card__title">Developer API</h3><span class="ha-badge ha-badge--warning">Beta</span></div>
  </div>
  <p class="ha-card__text">A REST API with typed clients, webhooks, and a sandbox.</p>
  <ul class="ha-card__footer" role="list"><li class="ha-tag">REST</li><li class="ha-tag">TypeScript</li></ul>
</article>`),
        h2('Interactive'),
        p('Add <code class="ha-inline-code">ha-card--interactive</code>, and put one link with <code class="ha-inline-code">ha-card__link</code> on the title. Its pseudo-element covers the whole card, so the card is one big target with one tab stop. The card shows the focus ring when the link has focus.'),
        demo(`
<article class="ha-card ha-card--glass ha-card--wash ha-card--interactive dm-card" style="--ha-cor:#ff8c42">
  <h3 class="ha-card__title"><a class="ha-card__link" href="#" style="color:inherit;text-decoration:none">Open the project</a></h3>
  <p class="ha-card__text">Hover lifts the card by 3px. Under reduced motion it does not move. Tab to the link to see the focus ring on the whole card.</p>
</article>`),
        h2('Equal-height grids'),
        p(`${ic('ha-card-grid')} fills the width with columns at least ${ic('--ha-card-min')} wide and stretches every card to the row height. Add ${ic('ha-card-grid--rows')} with ${ic('--ha-card-rows')} on browsers with subgrid, so the header, text, and footer of neighboring cards line up on shared rows. Without subgrid the cards fall back to a flex column with the footer pushed to the bottom.`),
        demo(`
<ul class="ha-card-grid ha-card-grid--rows" style="--ha-card-rows:3;--ha-card-min:220px" role="list">
  <li><article class="ha-card ha-card--glass"><h3 class="ha-card__title">Short</h3><p class="ha-card__text">One line.</p><div class="ha-card__footer"><span class="ha-tag">a</span></div></article></li>
  <li><article class="ha-card ha-card--glass"><h3 class="ha-card__title">A much longer title that wraps</h3><p class="ha-card__text">A longer body that takes several lines so you can see the footers stay aligned across the row.</p><div class="ha-card__footer"><span class="ha-tag">b</span></div></article></li>
  <li><article class="ha-card ha-card--glass"><h3 class="ha-card__title">Medium</h3><p class="ha-card__text">Two lines of text here.</p><div class="ha-card__footer"><span class="ha-tag">c</span></div></article></li>
</ul>`, { stage: 'doc-demo__stage--grid' }),
        cls([
          ['ha-card, --glass, --wash, --interactive', 'Card and modifiers.'],
          ['ha-card__header, __title, __text, __footer, __badge, __link', 'Parts.'],
          ['ha-card-grid, --rows, --center', 'Equal-height grid, with optional subgrid rows or a centered last row.'],
          ['ha-step, ha-step__num', 'A numbered step card.'],
          ['ha-tag-list, ul.ha-card__footer', 'List resets for tag rows.'],
          ['--ha-cor', 'The item color for the wash, badge, and dot.'],
        ]),
        h2('Accessibility'),
        a11yList(['Text on glass cards is tested on the composite over the canvas: text, muted, and accent-text all reach 4.5:1.', 'Use a heading in each card and a list for the grid so screen reader users get a count.', 'The wash is decorative and sits behind the content at low alpha.']),
        h2('Step cards and lists'),
        p('Footers and tag rows can be real lists: <code class="ha-inline-code">ul.ha-card__footer</code> and <code class="ha-inline-code">ul.ha-tag-list</code> reset the browser list styling. A numbered step card and the centered grid are documented under <a href="/components/feature-grid/">Feature grid and steps</a>.'),
      ].join('\n'),
    },
    {
      key: 'chip',
      title: 'Chip, tag, and badge',
      nav: 'Chip and badge',
      description: 'Chips for filters and skills, mono tags for technologies, and the status dot badge.',
      lede: 'Small labels with three levels of weight. See Badge for soft, outline, and solid variants.',
      keywords: 'tag status live private technical challenge label pill',
      source: SRC,
      body: [
        h2('Chip'),
        demo(`
<ul class="ha-chip-list" role="list">
  <li class="ha-chip">${icons.code} TypeScript</li>
  <li class="ha-chip">${icons.layers} Design systems</li>
  <li class="ha-chip">${icons.server} Infrastructure</li>
  <li><a class="ha-chip" href="#">${icons.external} A link chip</a></li>
</ul>`),
        h2('Tag'),
        p('Mono, 13px, outlined. For technologies and short metadata.'),
        demo(`
<span class="ha-tag">React</span>
<span class="ha-tag">TypeScript</span>
<span class="ha-tag">Tailwind</span>`),
        h2('Status badge'),
        p(`The dot color comes from ${ic('--ha-cor')}. The tone modifiers set it for you. The older presets ${ic('--live')}, ${ic('--challenge')}, and ${ic('--private')} still work.`),
        demo(`
<span class="ha-badge ha-badge--success">Live</span>
<span class="ha-badge ha-badge--warning">In review</span>
<span class="ha-badge ha-badge--private">Private</span>
<span class="ha-badge" style="--ha-cor:var(--ha-glow)">Beta</span>
<span class="ha-badge ha-badge--solid">New</span>`),
        cls([['ha-chip, ha-chip-list', 'Pill with optional icon, and the list that wraps them.'], ['ha-tag', 'Outlined mono label.'], ['ha-badge, --live, --challenge, --private, --solid', 'Status with a dot, or a solid pill. More variants on the Badge page.']]),
        h2('Accessibility'),
        a11yList(['Status is always written out as text. The dot is never the only signal.', 'Link chips are at least 36px tall; give them room on phones or use a button.', 'The solid badge is white on the accent fill, 5.18:1.']),
      ].join('\n'),
    },
    {
      key: 'section-heading',
      title: 'Section heading',
      description: 'An eyebrow, a title, and a lede stacked with the family rhythm, left aligned or centered.',
      lede: 'The three-part heading every section starts with.',
      keywords: 'eyebrow title lede heading section typography',
      source: SRC,
      body: [
        h2('Left aligned'),
        demo(`
<div class="ha-section-heading">
  <p class="ha-eyebrow">Projects</p>
  <h2 class="ha-h1">Things I built</h2>
  <p class="ha-lede">A few products and experiments, from side projects to client work.</p>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Centered'),
        demo(`
<div class="ha-section-heading ha-section-heading--center">
  <p class="ha-eyebrow ha-eyebrow--plain">Skills</p>
  <h2 class="ha-h1">What I work with</h2>
  <p class="ha-lede">Tools I reach for every week.</p>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Type roles'),
        demo(`
<p class="ha-display">Display</p>
<p class="ha-h1">Heading 1</p>
<p class="ha-h2">Heading 2</p>
<p class="ha-h3">Heading 3</p>
<p class="ha-lede">Lede, 18px or more.</p>
<p class="ha-body">Body, 16px.</p>
<p class="ha-small">Small, 15px.</p>
<p class="ha-caption">Caption, 13px at weight 500, for metadata.</p>`, { stage: 'doc-demo__stage--col', note: 'These classes set the look only. Choose the element for the document outline: one <code class="ha-inline-code">h1</code> per page, then <code class="ha-inline-code">h2</code> and <code class="ha-inline-code">h3</code> in order.' }),
        cls([['ha-section', 'Top padding of --ha-section between landing sections.'], ['ha-section-heading, --center', 'The stack.'], ['ha-eyebrow, --plain', 'Mono label. Uppercase by default.'], ['ha-display, ha-h1, ha-h2, ha-h3, ha-lede, ha-body, ha-small, ha-caption', 'Type roles.'], ['ha-hl', 'Gradient highlight for a word in a heading.']]),
        doDont(['Keep the eyebrow to a few words.', 'Let headings balance. They use <code>text-wrap: balance</code>.'], ['Use <code>faint</code> for the lede. Use <code>muted</code>.', 'Put a gradient highlight on more than a word or two.']),
      ].join('\n'),
    },
    {
      key: 'stat',
      title: 'Stat tile',
      description: 'A tile with a large display numeral and a label, for counts and achievements.',
      lede: 'Big numbers in the display face, with a plain label.',
      keywords: 'metric number count numeral saira',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<div class="ha-stat-grid" style="width:100%">
  <div class="ha-stat"><span class="ha-stat__value">12k</span><span class="ha-stat__label">Active teams</span></div>
  <div class="ha-stat"><span class="ha-stat__value">99.9%</span><span class="ha-stat__label">Uptime this year</span></div>
  <div class="ha-stat"><span class="ha-stat__value">4.8</span><span class="ha-stat__label">Average rating</span></div>
</div>`, { stage: 'doc-demo__stage--grid' }),
        p('The numeral uses <code class="ha-inline-code">--ha-font-display</code>, which is Saira Condensed in the default brand and falls back to Inter. The grid is one column on phones and three from 640px. The number uses <code class="ha-inline-code">accent-text</code> so it passes AA.'),
        h2('Compact'),
        demo(`
<div class="ha-stat-grid" style="width:100%">
  <div class="ha-stat ha-stat--compact"><span class="ha-stat__value">128</span><span class="ha-stat__label">Open tasks</span></div>
  <div class="ha-stat ha-stat--compact"><span class="ha-stat__value">42</span><span class="ha-stat__label">Closed this week</span></div>
  <div class="ha-stat ha-stat--compact"><span class="ha-stat__value">7</span><span class="ha-stat__label">Blocked</span></div>
</div>`, { stage: 'doc-demo__stage--grid', note: '<code class="ha-inline-code">ha-stat--compact</code> shrinks the padding and the numeral for dashboards.' }),
        cls([['ha-stat-grid', 'Responsive grid.'], ['ha-stat, --compact, __value, __label', 'The tile, its compact size, and its parts.']]),
        h2('Accessibility'),
        a11yList(['Pair every number with a label that makes sense alone.', 'If the numeral counts up, set the final value in the HTML and respect reduced motion.']),
      ].join('\n'),
    },
    {
      key: 'icon-tile',
      title: 'Icon tile',
      description: 'A rounded square that holds an icon, tinted by --ha-cor, in three sizes.',
      lede: 'An icon on a tinted rounded square.',
      keywords: 'icon box badge feature',
      source: SRC,
      body: [
        h2('Sizes and colors'),
        demo(`
<span class="ha-icon-tile ha-icon-tile--sm">${icons.zap}</span>
<span class="ha-icon-tile">${icons.palette}</span>
<span class="ha-icon-tile ha-icon-tile--lg" style="--ha-cor:#14b8a6">${icons.layers}</span>
<span class="ha-icon-tile" style="--ha-cor:#8b5cf6">${icons.eye}</span>
<span class="ha-icon-tile" style="--ha-cor:#a8e05f">${icons.cap}</span>`),
        p('The tint mixes 16% of <code class="ha-inline-code">--ha-cor</code> into <code class="ha-inline-code">surface-2</code>. The icon takes the text color, so it keeps contrast on any tint.'),
        cls([['ha-icon-tile, --sm, --lg', '40, 52, and 64px tiles.'], ['--ha-cor', 'The tint color.']]),
        h2('Accessibility'),
        a11yList(['Decorative icons need <code class="ha-inline-code">aria-hidden="true"</code>. If the tile carries meaning alone, give it a text alternative.']),
      ].join('\n'),
    },
    {
      key: 'meta-list',
      title: 'Meta list',
      description: 'Icon plus label units that never stack the icon above the text, for roles, locations, and facts.',
      lede: 'The v4 rule as a component: the icon stays beside its text.',
      keywords: 'icon label hero meta location role mobile',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<ul class="ha-meta" role="list">
  <li class="ha-meta__item">${icons.cap}<span>Senior Product Designer at Northwind Analytics</span></li>
  <li class="ha-meta__item">${icons.pin}<span>Lisbon, Portugal</span></li>
  <li class="ha-meta__item">${icons.globe}<span>English, Portuguese, Spanish</span></li>
</ul>`, { stage: 'doc-demo__stage--col', note: 'Under 520px each unit is on its own line. A long label wraps beside the icon.' }),
        p('Each item is <code class="ha-inline-code">inline-flex</code> with <code class="ha-inline-code">align-items: flex-start</code>. The icon is 16px, <code class="ha-inline-code">flex: none</code>, and offset to line up with the first line of text. Wrap the text in a <code class="ha-inline-code">&lt;span&gt;</code>.'),
        h2('Items that stay on one line'),
        p('Add <code class="ha-inline-code">ha-meta--nowrap</code> when each item must never break. Every item is icon and label on one line with <code class="ha-inline-code">white-space: nowrap</code>, and the list wraps between items, never inside one. A long label can then overflow a phone, so give it a short version.'),
        p('Provide two labels in the item: <code class="ha-inline-code">ha-meta__long</code> and <code class="ha-inline-code">ha-meta__short</code>. Below 480px the short one replaces the long one. Keep both readable on their own, because screen readers get the visible one only.'),
        demo(`
<ul class="ha-meta ha-meta--nowrap" role="list">
  <li class="ha-meta__item">${icons.cap}<span><span class="ha-meta__long">B.Sc. Student in Computer Science at CIn/UFPE</span><span class="ha-meta__short">CS student, CIn/UFPE</span></span></li>
  <li class="ha-meta__item">${icons.pin}<span>Recife, Brazil</span></li>
</ul>`, { stage: 'doc-demo__stage--col', note: 'Under 480px the long label is replaced by the short one.' }),
        cls([['ha-meta, --start', 'The row. Centered by default; --start aligns left.'], ['ha-meta--nowrap', 'Each item on one line. The list wraps between items.'], ['ha-meta__item', 'One icon and label unit.'], ['ha-meta__long, ha-meta__short', 'A label pair. The short one replaces the long one below 480px.']]),
        doDont(['Wrap the label in a span.', 'Keep icons decorative with aria-hidden.'], ['Put the icon in a separate block above the text.', 'Let a row of meta items wrap into a ragged cloud on phones.']),
      ].join('\n'),
    },
    {
      key: 'footer',
      title: 'Footer',
      description: 'A three-column footer layout with titled link lists and a bottom line, collapsing to one column on tablets.',
      lede: 'A quiet closing section with real, tappable links.',
      keywords: 'links columns bottom',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<footer class="ha-footer" style="margin-top:0;width:100%">
  <div class="ha-footer__grid">
    <div><a class="ha-brand" href="#">${mark(28)}<span class="ha-brand__name">Acme</span></a><p class="ha-small" style="margin-top:12px">Tools for careful teams.</p></div>
    <div><h2 class="ha-footer__title">Product</h2><ul class="ha-footer__links" role="list"><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li></ul></div>
    <div><h2 class="ha-footer__title">Company</h2><ul class="ha-footer__links" role="list"><li><a href="#">About</a></li><li><a href="#">Contact</a></li></ul></div>
  </div>
  <p class="ha-footer__bottom">Copyright 2026 Acme.</p>
</footer>`, { stage: 'doc-demo__stage--grid' }),
        cls([['ha-footer', 'Root with a top border and a gradient into surface-2.'], ['ha-footer__grid', '1.4fr 1fr 1fr columns; one column under 760px.'], ['ha-footer__title, __links, __bottom', 'Parts.']]),
        h2('Accessibility'),
        a11yList(['Links are 40px tall. Titles are mono 13px in <code class="ha-inline-code">faint</code>, which passes on the footer gradient in both themes.', 'Use <code class="ha-inline-code">&lt;footer&gt;</code> for the page footer so it is a landmark.']),
      ].join('\n'),
    },
  ];
}
