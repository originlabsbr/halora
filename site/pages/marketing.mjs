import { a11yList, callout, demo, doDont, h2, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';
import { mark } from '../lib/layout.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/marketing.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

export function marketingPages() {
  return [
    {
      key: 'hero-cta',
      title: 'Hero, CTA banner, and logo cloud',
      nav: 'Hero, CTA, logo cloud',
      description: 'A centered or left-aligned hero with eyebrow, headline, lede, and actions, a call-to-action banner with a glow, and a wrapping logo cloud.',
      lede: 'The three blocks that open and close a landing page.',
      keywords: 'hero landing cta call to action banner logo cloud customers marketing',
      source: SRC,
      body: [
        h2('Hero'),
        demo(`
<section class="ha-hero" style="width:100%;padding-block:40px">
  <p class="ha-eyebrow"><span class="ha-pulse-dot" aria-hidden="true"></span>Now in public beta</p>
  <h2 class="ha-h1">Ship interfaces that <span class="ha-hl">feel finished</span></h2>
  <p class="ha-lede">Acme turns your designs into production components, with tokens, themes, and accessibility handled for you.</p>
  <div class="ha-button-group ha-button-group--center ha-hero__actions">
    <a class="ha-button ha-button--primary ha-button--lg" href="#">Start free${icons.arrow}</a>
    <a class="ha-button ha-button--secondary ha-button--lg" href="#">Book a demo</a>
  </div>
</section>`, { stage: 'doc-demo__stage--grid', note: 'Centered. Add <code class="ha-inline-code">ha-hero--start</code> for left aligned copy.' }),
        h2('Left aligned hero with media'),
        demo(`
<section class="ha-hero ha-hero--start" style="width:100%;padding-block:40px">
  <span class="ha-badge ha-badge--soft ha-badge--info">Changelog</span>
  <h2 class="ha-h2">Version 2.4 is here</h2>
  <p class="ha-lede">Dark mode for charts, faster search, and a calmer settings page.</p>
  <a class="ha-link-arrow" href="#">Read the release notes${icons.arrow}</a>
</section>`, { stage: 'doc-demo__stage--grid' }),
        h2('CTA banner'),
        demo(`
<section class="ha-cta" style="width:100%" aria-labelledby="cta-demo-title">
  <h2 class="ha-h2" id="cta-demo-title">Ready to build something careful?</h2>
  <p class="ha-lede">Create a free workspace in under a minute. No credit card.</p>
  <div class="ha-button-group ha-button-group--center">
    <a class="ha-button ha-button--primary ha-button--lg" href="#">Create workspace</a>
    <a class="ha-button ha-button--ghost ha-button--lg" href="#">Talk to sales</a>
  </div>
</section>`, { stage: 'doc-demo__stage--grid', note: 'The halo behind the banner fades to transparent before the card edge.' }),
        h2('Logo cloud'),
        p(`Use any logo that is an inline svg or an image. Logos start muted and brighten on hover. Wrap them in a list with ${c('aria-label')}.`),
        demo(`
<ul class="ha-logo-cloud" aria-label="Trusted by" style="width:100%">
  <li>${mark(28)}Orbit</li>
  <li><img src="/demo-logos/ring-round.svg" alt="" width="28" height="28">Northwind</li>
  <li><img src="/demo-logos/tile-square.svg" alt="" width="28" height="28">Leaf</li>
  <li><img src="/demo-logos/glyph-transparent.svg" alt="" width="28" height="28">Nova</li>
  <li><img src="/demo-logos/tall.svg" alt="" width="28" height="28">Tower</li>
</ul>`, { stage: 'doc-demo__stage--grid' }),
        cls([
          ['ha-hero, --start, __actions, __media', 'A hero section. Centered by default.'],
          ['ha-cta', 'A banner card with a halo.'],
          ['ha-logo-cloud', 'A wrapping row of logos with names.'],
        ]),
        h2('Accessibility'),
        a11yList(['One <code class="ha-inline-code">h1</code> per page: the hero headline is usually it. These demos use h2 because the page already has an h1.', 'Hero copy uses balanced headings and pretty paragraphs. Buttons stack and are 44px tall on phones.', 'Logos that sit next to their name use empty alt text. Give each its name as text.']),
        doDont(['Use one primary action in a hero.', 'Say what the product does in the lede.'], ['Put three primary buttons side by side.', 'Hide the pitch behind a video.']),
      ].join('\n'),
    },
    {
      key: 'feature-grid',
      title: 'Feature grid and step cards',
      nav: 'Feature grid and steps',
      description: 'A responsive grid of features with icon tiles, and numbered step cards for how-it-works sections.',
      lede: 'Explain what a product does in a grid, then how to start in three steps.',
      keywords: 'features grid benefits steps numeral how it works card marketing icon',
      source: SRC,
      body: [
        h2('Feature grid'),
        demo(`
<ul class="ha-features" role="list" style="width:100%">
  <li class="ha-feature"><span class="ha-icon-tile">${icons.zap}</span><h3 class="ha-feature__title">Fast by default</h3><p class="ha-feature__text">Pages ship almost no JavaScript, and styles are one cached file.</p></li>
  <li class="ha-feature"><span class="ha-icon-tile" style="--ha-cor:#8b5cf6">${icons.eye}</span><h3 class="ha-feature__title">Accessible</h3><p class="ha-feature__text">Contrast is tested for every color pair, in both themes.</p></li>
  <li class="ha-feature"><span class="ha-icon-tile" style="--ha-cor:#14b8a6">${icons.layers}</span><h3 class="ha-feature__title">Composable</h3><p class="ha-feature__text">Small parts that fit together, with no framework required.</p></li>
  <li class="ha-feature"><span class="ha-icon-tile" style="--ha-cor:#2563eb">${icons.lock}</span><h3 class="ha-feature__title">Private</h3><p class="ha-feature__text">No tracking and no remote fonts unless you add them.</p></li>
</ul>`, { stage: 'doc-demo__stage--grid', note: 'Columns are at least 260px wide and fill the row. On a phone they become one column.' }),
        h2('Feature cards'),
        demo(`
<ul class="ha-card-grid ha-card-grid--center" role="list" style="--ha-card-min:220px;width:100%">
  <li><article class="ha-card ha-card--glass ha-card--wash" style="--ha-cor:#ea580c"><span class="ha-icon-tile">${icons.palette}</span><h3 class="ha-card__title">Themes</h3><p class="ha-card__text">Swap brands with one attribute.</p></article></li>
  <li><article class="ha-card ha-card--glass ha-card--wash" style="--ha-cor:#2563eb"><span class="ha-icon-tile">${icons.code}</span><h3 class="ha-card__title">Tokens</h3><p class="ha-card__text">One source for CSS, JSON, and Tailwind.</p></article></li>
  <li><article class="ha-card ha-card--glass ha-card--wash" style="--ha-cor:#16a34a"><span class="ha-icon-tile">${icons.checkCircle}</span><h3 class="ha-card__title">Tested</h3><p class="ha-card__text">A contrast gate runs on every change.</p></article></li>
</ul>`, { stage: 'doc-demo__stage--grid', note: '<code class="ha-inline-code">ha-card-grid--center</code> keeps cards at a fixed width and centers a short last row.' }),
        h2('Step cards'),
        p(`A step is a card with a display numeral. ${c('ha-step__num')} uses the display face and the accent text color.`),
        demo(`
<ol class="ha-card-grid" role="list" style="--ha-card-min:220px;width:100%">
  <li><div class="ha-card ha-card--glass ha-step ha-step--line"><span class="ha-step__num" aria-hidden="true">01</span><h3 class="ha-card__title"><span class="ha-visually-hidden">Step 1: </span>Install</h3><p class="ha-card__text">Add the package or link the CDN stylesheet.</p></div></li>
  <li><div class="ha-card ha-card--glass ha-step ha-step--line"><span class="ha-step__num" aria-hidden="true">02</span><h3 class="ha-card__title"><span class="ha-visually-hidden">Step 2: </span>Theme</h3><p class="ha-card__text">Set data-theme and pick a brand.</p></div></li>
  <li><div class="ha-card ha-card--glass ha-step ha-step--line"><span class="ha-step__num" aria-hidden="true">03</span><h3 class="ha-card__title"><span class="ha-visually-hidden">Step 3: </span>Build</h3><p class="ha-card__text">Use the classes and ship.</p></div></li>
</ol>`, { stage: 'doc-demo__stage--grid' }),
        cls([
          ['ha-features, ha-feature, __title, __text', 'The feature grid and one feature.'],
          ['ha-card-grid--center', 'Fixed width cards with a centered last row.'],
          ['ha-step, --line, __num', 'A numbered step card with an optional accent line on top.'],
        ]),
        h2('Accessibility'),
        a11yList(['Features are a list. Each has a heading at the right level for the section it sits in.', 'The step numeral is decorative. The step number is in the hidden text of the heading, and the list is an ordered list.']),
      ].join('\n'),
    },
    {
      key: 'pricing-testimonial',
      title: 'Pricing and testimonial',
      nav: 'Pricing and testimonial',
      description: 'Pricing cards with a featured plan, price, period, and feature checklist, and testimonial cards with an avatar and attribution.',
      lede: 'Plans and social proof, built from the same parts as cards.',
      keywords: 'pricing plan tier price testimonial quote review customer marketing',
      source: SRC,
      body: [
        h2('Pricing'),
        demo(`
<div class="ha-grid ha-grid--3" style="width:100%;align-items:stretch">
  <article class="ha-pricing">
    <h3 class="ha-pricing__name">Starter</h3>
    <p class="ha-pricing__desc">For side projects.</p>
    <p class="ha-pricing__price">$0<span class="ha-pricing__period">/ month</span></p>
    <ul class="ha-list ha-list--check"><li>3 projects</li><li>Community support</li></ul>
    <a class="ha-button ha-button--secondary ha-button--block" href="#">Start free</a>
  </article>
  <article class="ha-pricing ha-pricing--featured" aria-labelledby="pr-team">
    <span class="ha-badge ha-badge--solid ha-pricing__flag">Most popular</span>
    <h3 class="ha-pricing__name" id="pr-team">Team</h3>
    <p class="ha-pricing__desc">For growing teams.</p>
    <p class="ha-pricing__price">$12<span class="ha-pricing__period">/ seat / month</span></p>
    <ul class="ha-list ha-list--check"><li>Unlimited projects</li><li>Priority support</li><li>Single sign-on</li></ul>
    <a class="ha-button ha-button--primary ha-button--block" href="#">Start trial</a>
  </article>
  <article class="ha-pricing">
    <h3 class="ha-pricing__name">Enterprise</h3>
    <p class="ha-pricing__desc">For large organizations.</p>
    <p class="ha-pricing__price">Custom</p>
    <ul class="ha-list ha-list--check"><li>Audit logs</li><li>Dedicated support</li></ul>
    <a class="ha-button ha-button--secondary ha-button--block" href="#">Contact sales</a>
  </article>
</div>`, { stage: 'doc-demo__stage--grid', note: 'The featured plan has a 2px accent outline and a flag. Prices use tabular figures.' }),
        h2('Testimonial'),
        demo(`
<div class="ha-grid ha-grid--2" style="width:100%">
  <figure class="ha-quote">
    <blockquote class="ha-quote__text">"We replaced three internal libraries with one. Our pages got lighter and the accessibility audit passed on the first try."</blockquote>
    <figcaption class="ha-quote__author"><span class="ha-avatar" style="--ha-cor:#2563eb" role="img" aria-label="Ada Lovelace">AL</span><span><span class="ha-quote__name">Ada Lovelace</span><span class="ha-quote__role">Head of Engineering, Northwind</span></span></figcaption>
  </figure>
  <figure class="ha-quote">
    <blockquote class="ha-quote__text">"The defaults are good enough that we rarely write custom CSS. When we do, nothing fights us."</blockquote>
    <figcaption class="ha-quote__author"><span class="ha-avatar" style="--ha-cor:#16a34a" role="img" aria-label="Grace Hopper">GH</span><span><span class="ha-quote__name">Grace Hopper</span><span class="ha-quote__role">Design Lead, Leaf</span></span></figcaption>
  </figure>
</div>`, { stage: 'doc-demo__stage--grid' }),
        cls([
          ['ha-pricing, --featured, __name, __desc, __price, __period, __flag', 'A plan card.'],
          ['ha-quote, __text, __author, __name, __role', 'A testimonial.'],
        ]),
        h2('Accessibility'),
        a11yList(['Each plan is an article with a heading. The featured plan is marked by the flag text, not only by the outline.', 'Make the price readable out loud: "$12 per seat per month". The period text carries the unit.', 'Use <code class="ha-inline-code">figure</code>, <code class="ha-inline-code">blockquote</code>, and <code class="ha-inline-code">figcaption</code> so the quote and its source stay together.']),
        callout('note', '<p>Use real quotes from real customers, with permission. Invented praise breaks trust and, in many places, the law.</p>'),
      ].join('\n'),
    },
    {
      key: 'faq',
      title: 'FAQ',
      description: 'A frequently asked questions section: a heading column beside a stack of accordion items, collapsing to one column on tablets.',
      lede: 'Answer the questions people ask before they buy.',
      keywords: 'faq questions answers accordion help support marketing',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<section class="ha-faq" style="width:100%" aria-labelledby="faq-title">
  <div class="ha-section-heading" style="margin-bottom:0">
    <p class="ha-eyebrow">FAQ</p>
    <h2 class="ha-h2" id="faq-title">Questions, answered</h2>
    <p class="ha-lede">Cannot find what you need? <a class="ha-link" href="#">Write to us</a>.</p>
  </div>
  <div class="ha-accordion">
    <details class="ha-accordion__item" name="faq-demo" open><summary>Is there a free plan?</summary><div class="ha-accordion__body"><p>Yes. The Starter plan is free for up to three projects.</p></div></details>
    <details class="ha-accordion__item" name="faq-demo"><summary>Can I cancel at any time?</summary><div class="ha-accordion__body"><p>Yes. Cancel from your settings and you keep access until the end of the billing period.</p></div></details>
    <details class="ha-accordion__item" name="faq-demo"><summary>Do you offer discounts for nonprofits?</summary><div class="ha-accordion__body"><p>We give nonprofits and students 50 percent off. Contact us with a proof of status.</p></div></details>
  </div>
</section>`, { stage: 'doc-demo__stage--grid', note: 'From 900px the heading sits beside the questions. Open one and the others close.' }),
        h2('Accessibility'),
        a11yList(['The FAQ builds on native <code class="ha-inline-code">details</code> elements, so the open state and keyboard behavior come from the browser.', 'The section has a heading and is labelled by it.']),
        doDont(['Write questions the way customers ask them.', 'Link to a longer answer when one is needed.'], ['Hide pricing or limits in the answers.', 'Repeat marketing copy as an answer.']),
      ].join('\n'),
    },
  ];
}
