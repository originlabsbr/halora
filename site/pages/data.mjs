import { a11yList, callout, demo, doDont, h2, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/data.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

export function dataPages() {
  return [
    {
      key: 'badge',
      title: 'Badge and kbd',
      nav: 'Badge and kbd',
      description: 'Status badges in dot, soft, outline, and solid variants with info, success, warning, and danger tones, plus keyboard key caps.',
      lede: 'Small status labels in four weights, and a key cap for shortcuts.',
      keywords: 'badge status label pill dot soft outline solid tone kbd keyboard shortcut key',
      source: SRC,
      body: [
        h2('Dot'),
        p('The original badge: a colored dot and a plain label. The dot color comes from <code class="ha-inline-code">--ha-cor</code> or a tone modifier.'),
        demo(`
<span class="ha-badge ha-badge--success">Active</span>
<span class="ha-badge ha-badge--warning">Pending</span>
<span class="ha-badge ha-badge--danger">Failed</span>
<span class="ha-badge ha-badge--info">Draft</span>
<span class="ha-badge">Default</span>
<span class="ha-badge" style="--ha-cor:var(--ha-glow)">Beta</span>`),
        h2('Soft'),
        p('A 6 percent tint of the tone behind text in the tone color, with a faint outline. Every tone passes 4.5:1 on its own tint.'),
        demo(`
<span class="ha-badge ha-badge--soft">New</span>
<span class="ha-badge ha-badge--soft ha-badge--success">Paid</span>
<span class="ha-badge ha-badge--soft ha-badge--warning">Due soon</span>
<span class="ha-badge ha-badge--soft ha-badge--danger">Overdue</span>
<span class="ha-badge ha-badge--soft ha-badge--info">Scheduled</span>
<span class="ha-badge ha-badge--soft ha-badge--neutral">Archived</span>`),
        h2('Outline and solid'),
        demo(`
<span class="ha-badge ha-badge--outline">Outline</span>
<span class="ha-badge ha-badge--outline ha-badge--dot ha-badge--success">Outline with dot</span>
<span class="ha-badge ha-badge--solid">Solid</span>
<span class="ha-badge ha-badge--solid ha-badge--dot">Solid with dot</span>`, { note: 'Solid is always the accent fill with the on-accent color, so it works in every brand. Tones are for dot, soft, and outline.' }),
        h2('Keyboard keys'),
        demo(`
<p>Press <kbd class="ha-kbd">/</kbd> to search, or <kbd class="ha-kbd">Ctrl</kbd> <kbd class="ha-kbd">K</kbd>.</p>
<p>Save with <kbd class="ha-kbd">&#8984;</kbd> <kbd class="ha-kbd">S</kbd>.</p>`, { stage: 'doc-demo__stage--col' }),
        cls([
          ['ha-badge', 'Dot and label. Tones: --info, --success, --warning, --danger, --neutral.'],
          ['ha-badge--soft, --outline, --solid', 'Variants. Add --dot to show the dot.'],
          ['ha-kbd', 'A key cap. Use the kbd element.'],
        ]),
        h2('Accessibility'),
        a11yList(['The status is always in the text. The dot and the tone are never the only signal.', 'Soft badges use <code class="ha-inline-code">danger</code>, <code class="ha-inline-code">success</code>, <code class="ha-inline-code">warning</code>, and <code class="ha-inline-code">info</code> as text, all at 4.5:1 on a tinted background in every brand.', 'Badges are not interactive. For a clickable tag, use a chip.']),
        doDont(['Use one or two words.', 'Keep one variant per list.'], ['Use color alone to mark state.', 'Use a solid badge for dozens of rows.']),
      ].join('\n'),
    },
    {
      key: 'avatar',
      title: 'Avatar',
      description: 'Circular and rounded-square avatars with an image or initials, five sizes, a status dot, and an overlapping group.',
      lede: 'A person or an account, as a picture or as initials.',
      keywords: 'avatar profile picture initials user group status online',
      source: SRC,
      body: [
        h2('Initials and images'),
        demo(`
<span class="ha-avatar" style="--ha-cor:#2563eb" role="img" aria-label="Ada Lovelace">AL</span>
<span class="ha-avatar" style="--ha-cor:#16a34a" role="img" aria-label="Grace Hopper">GH</span>
<span class="ha-avatar" style="--ha-cor:#9333ea" role="img" aria-label="Alan Turing">AT</span>
<span class="ha-avatar"><img src="/logo/halora-mark-tile.svg" alt="Halora team" width="40" height="40"></span>
<span class="ha-avatar ha-avatar--square" style="--ha-cor:#ea580c" role="img" aria-label="Acme Inc">AC</span>`),
        h2('Sizes'),
        demo(`
<span class="ha-avatar ha-avatar--xs" role="img" aria-label="XS">A</span>
<span class="ha-avatar ha-avatar--sm" role="img" aria-label="SM">AL</span>
<span class="ha-avatar" role="img" aria-label="MD">AL</span>
<span class="ha-avatar ha-avatar--lg" role="img" aria-label="LG">AL</span>
<span class="ha-avatar ha-avatar--xl" role="img" aria-label="XL">AL</span>`, { note: '24, 32, 40, 56, and 80px. Set <code class="ha-inline-code">--ha-avatar-size</code> for any other size.' }),
        h2('Status'),
        demo(`
<span class="ha-avatar" data-status="online" style="--ha-cor:#16a34a" role="img" aria-label="Ada Lovelace, online">AL</span>
<span class="ha-avatar" data-status="busy" style="--ha-cor:#dc2626" role="img" aria-label="Grace Hopper, busy">GH</span>
<span class="ha-avatar" data-status="away" role="img" aria-label="Alan Turing, away">AT</span>`),
        h2('Group'),
        demo(`
<div class="ha-avatar-group" role="group" aria-label="Team members">
  <span class="ha-avatar" style="--ha-cor:#2563eb" role="img" aria-label="Ada Lovelace">AL</span>
  <span class="ha-avatar" style="--ha-cor:#16a34a" role="img" aria-label="Grace Hopper">GH</span>
  <span class="ha-avatar" style="--ha-cor:#9333ea" role="img" aria-label="Alan Turing">AT</span>
  <span class="ha-avatar" role="img" aria-label="and 4 more">+4</span>
</div>`, { note: 'Each avatar overlaps the one before it and has a ring in the page color, so the edges stay clear.' }),
        cls([
          ['ha-avatar, --xs, --sm, --lg, --xl, --square', 'The avatar, sizes, and the rounded square shape.'],
          ['data-status="online | busy | away"', 'A status dot at the bottom right.'],
          ['ha-avatar-group', 'Overlapping avatars.'],
        ]),
        h2('Accessibility'),
        a11yList(['Initials use <code class="ha-inline-code">role="img"</code> with a name, so a screen reader says "Ada Lovelace" and not "A L".', 'Images need <code class="ha-inline-code">alt</code>. If the name is next to the avatar, use <code class="ha-inline-code">alt=""</code>.', 'Status is part of the label: "online", not only a green dot.']),
      ].join('\n'),
    },
    {
      key: 'table',
      title: 'Table',
      description: 'Data tables with a sticky-looking header, zebra and hover options, compact density, numeric columns, horizontal scrolling, and stacked rows on phones.',
      lede: 'Real tables for real data, that still work on a phone.',
      keywords: 'table data grid rows columns zebra responsive stack scroll thead',
      source: SRC,
      body: [
        h2('Default'),
        demo(`
<div class="ha-table-wrap" tabindex="0" role="region" aria-label="Recent invoices" style="width:100%">
  <table class="ha-table ha-table--hover">
    <caption>Recent invoices</caption>
    <thead><tr><th scope="col">Invoice</th><th scope="col">Customer</th><th scope="col">Status</th><th scope="col" class="is-num">Amount</th></tr></thead>
    <tbody>
      <tr><th scope="row">INV-1042</th><td>Northwind</td><td><span class="ha-badge ha-badge--soft ha-badge--success">Paid</span></td><td class="is-num">$2,400.00</td></tr>
      <tr><th scope="row">INV-1043</th><td>Globex</td><td><span class="ha-badge ha-badge--soft ha-badge--warning">Due soon</span></td><td class="is-num">$890.50</td></tr>
      <tr><th scope="row">INV-1044</th><td>Initech</td><td><span class="ha-badge ha-badge--soft ha-badge--danger">Overdue</span></td><td class="is-num">$12,000.00</td></tr>
    </tbody>
  </table>
</div>`, { stage: 'doc-demo__stage--grid', note: 'Hover a row to highlight it. Numbers are right aligned and use tabular figures.' }),
        h2('Zebra and compact'),
        demo(`
<div class="ha-table-wrap" tabindex="0" role="region" aria-label="Release history" style="width:100%">
  <table class="ha-table ha-table--zebra ha-table--compact">
    <thead><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">Notes</th></tr></thead>
    <tbody>
      <tr><th scope="row">2.4.0</th><td>Mar 12</td><td>Dark mode for charts</td></tr>
      <tr><th scope="row">2.3.1</th><td>Feb 28</td><td>Fixes a crash on export</td></tr>
      <tr><th scope="row">2.3.0</th><td>Feb 10</td><td>Team workspaces</td></tr>
      <tr><th scope="row">2.2.0</th><td>Jan 22</td><td>Faster search</td></tr>
    </tbody>
  </table>
</div>`, { stage: 'doc-demo__stage--grid', note: 'Alternate rows are tinted, and the cell padding is smaller.' }),
        h2('Stacked on phones'),
        p(`Add ${c('ha-table--stack')} and a ${c('data-label')} on each cell. Under 640px each row becomes a small card and every value shows its label.`),
        demo(`
<div class="ha-table-wrap" style="width:100%">
  <table class="ha-table ha-table--stack">
    <caption>Team</caption>
    <thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Location</th></tr></thead>
    <tbody>
      <tr><th scope="row" data-label="Name">Ada Lovelace</th><td data-label="Role">Engineer</td><td data-label="Location">London</td></tr>
      <tr><th scope="row" data-label="Name">Grace Hopper</th><td data-label="Role">Admiral</td><td data-label="Location">New York</td></tr>
    </tbody>
  </table>
</div>`, { stage: 'doc-demo__stage--grid', note: 'Narrow your window below 640px to see the stack.' }),
        cls([
          ['ha-table-wrap', 'Scroll container. Give it tabindex 0, a role of region, and a label so keyboard users can scroll it.'],
          ['ha-table, --zebra, --hover, --compact, --stack', 'The table and its options.'],
          ['is-num', 'Right aligned numeric cell.'],
        ]),
        h2('Accessibility'),
        a11yList(['Use <code class="ha-inline-code">th</code> with <code class="ha-inline-code">scope</code> for headers, and a <code class="ha-inline-code">caption</code> or a label for the table.', 'Header text is muted at 13px with letter spacing and passes 4.5:1 on the header background.', 'Do not use a table for layout. For lists of cards, use a grid.']),
      ].join('\n'),
    },
    {
      key: 'accordion',
      title: 'Accordion',
      description: 'A stack of native details and summary elements styled as cards, with optional exclusive opening through the name attribute.',
      lede: 'Native details and summary, styled. No JavaScript.',
      keywords: 'accordion details summary expand collapse faq disclosure',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<div class="ha-accordion" style="width:100%">
  <details class="ha-accordion__item" open>
    <summary>Can I use Halora without a build step?</summary>
    <div class="ha-accordion__body"><p>Yes. Load the stylesheet from the CDN and, if you need behaviors, one script tag.</p></div>
  </details>
  <details class="ha-accordion__item">
    <summary>Does it work with Tailwind?</summary>
    <div class="ha-accordion__body"><p>Yes. The Tailwind preset maps theme keys to the CSS variables.</p></div>
  </details>
  <details class="ha-accordion__item">
    <summary>Is there a dark theme?</summary>
    <div class="ha-accordion__body"><p>Light and dark are both first class, and you can switch them with one attribute.</p></div>
  </details>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Exclusive'),
        p(`Give every item the same ${c('name')} and the browser keeps only one open. Browsers that do not support it simply let several stay open.`),
        demo(`
<div class="ha-accordion" style="width:100%">
  <details class="ha-accordion__item" name="ex" open><summary>Step one: install</summary><div class="ha-accordion__body"><p>Add the package.</p></div></details>
  <details class="ha-accordion__item" name="ex"><summary>Step two: import</summary><div class="ha-accordion__body"><p>Import the stylesheet.</p></div></details>
  <details class="ha-accordion__item" name="ex"><summary>Step three: build</summary><div class="ha-accordion__body"><p>Use the classes.</p></div></details>
</div>`, { stage: 'doc-demo__stage--col', note: 'Open one item and the others close.' }),
        cls([['ha-accordion', 'The stack.'], ['ha-accordion__item', 'A details element.'], ['ha-accordion__body', 'The content under the summary.']]),
        h2('Accessibility'),
        a11yList(['The summary is a real disclosure button: Enter and Space toggle it, and the open state is announced.', 'The summary is at least 56px tall, with a visible focus ring inside the card.', 'The chevron is drawn by CSS. The open state also changes its direction, so it is not color alone.']),
      ].join('\n'),
    },
    {
      key: 'list-timeline',
      title: 'List, timeline, and description list',
      nav: 'List and timeline',
      description: 'Styled lists with bullets, checks, or dividers, a vertical timeline for events, and a description list for key and value pairs.',
      lede: 'Three ways to show a sequence of related items.',
      keywords: 'list check bullet timeline history steps description list dl dt dd key value',
      source: SRC,
      body: [
        h2('List'),
        demo(`
<ul class="ha-list" style="width:min(100%,260px)"><li>Design tokens</li><li>Glass components</li><li>Small behaviors</li></ul>
<ul class="ha-list ha-list--check" style="width:min(100%,260px)"><li>Unlimited projects</li><li>Priority support</li><li>Single sign-on</li></ul>
<ul class="ha-list ha-list--divided ha-list--plain" style="width:min(100%,260px)"><li>Profile</li><li>Billing</li><li>Security</li></ul>`, { note: 'Bullets, checks, and a divided list with no marker.' }),
        h2('Timeline'),
        demo(`
<ol class="ha-timeline" style="width:min(100%,480px)">
  <li class="ha-timeline__item is-done"><span class="ha-timeline__time">Mar 1</span><h3 class="ha-timeline__title">Project created</h3><p class="ha-timeline__text">Ada set up the workspace.</p></li>
  <li class="ha-timeline__item is-done"><span class="ha-timeline__time">Mar 8</span><h3 class="ha-timeline__title">First release</h3><p class="ha-timeline__text">Version 1.0 went to 40 customers.</p></li>
  <li class="ha-timeline__item"><span class="ha-timeline__time">Mar 20</span><h3 class="ha-timeline__title">Public launch</h3><p class="ha-timeline__text">Planned.</p></li>
</ol>`, { note: 'Filled dots are done. The hollow one is next.' }),
        h2('Description list'),
        demo(`
<dl class="ha-dl" style="width:100%">
  <dt>Plan</dt><dd>Team, billed yearly</dd>
  <dt>Seats</dt><dd>12 of 15 used</dd>
  <dt>Renews</dt><dd>April 3, 2026</dd>
  <dt>Owner</dt><dd>ada@example.com</dd>
</dl>`, { stage: 'doc-demo__stage--col', note: 'Under 520px the terms sit above their values.' }),
        cls([
          ['ha-list, --check, --plain, --divided', 'A list with accent bullets, checks, no marker, or dividers.'],
          ['ha-timeline, __item, __time, __title, __text', 'A vertical sequence. is-done fills the dot.'],
          ['ha-dl', 'Two columns of dt and dd.'],
        ]),
        h2('Accessibility'),
        a11yList(['Lists stay real <code class="ha-inline-code">ul</code> and <code class="ha-inline-code">ol</code> elements. Use <code class="ha-inline-code">ol</code> for the timeline so the order is announced.', 'The check marks and dots are drawn by CSS and are decorative. Put the meaning in the text.', 'Description lists keep the dt and dd relation for screen readers.']),
      ].join('\n'),
    },
  ];
}
