import { a11yList, callout, demo, doDont, h2, p, table } from '../lib/ui.mjs';
import { icons } from "../lib/icons.mjs";
import { mark } from '../lib/layout.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/media-layout.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;


export function mediaLayoutPages() {
  return [
    {
      key: 'media',
      title: 'Media frame',
      description: 'A square frame that shows any logo or icon without deformation: round, square, transparent, wide, tiny, SVG, or bitmap, with sizes, shapes, a per-item background, and an optional hairline.',
      lede: 'One box for every logo. Contained, padded, never stretched.',
      keywords: 'logo icon image frame media favicon avatar contain object-fit square circle transparent wide plate hairline gallery',
      source: SRC,
      body: [
        h2('A gallery of mixed logos'),
        p(`Every frame is the same size. The image is contained in the padded box with ${c('object-fit: contain')}, so a wide wordmark, a tall tower, a round badge, and a favicon all keep their proportions.`),
        demo(`
<ul class="ha-media-grid" role="list" style="width:100%">
  <li><span class="ha-media ha-media--lg"><img src="/demo-logos/ring-round.svg" alt="" width="96" height="96"></span><span>Round SVG</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/demo-logos/tile-square.svg" alt="" width="96" height="96"></span><span>Square SVG</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/demo-logos/glyph-transparent.svg" alt="" width="64" height="64"></span><span>Transparent</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/demo-logos/wordmark-wide.svg" alt="" width="240" height="60"></span><span>Wide</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/demo-logos/tall.svg" alt="" width="40" height="100"></span><span>Tall</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/favicon-32.png" alt="" width="32" height="32"></span><span>Favicon, 32px PNG</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/icon-512.png" alt="" width="512" height="512"></span><span>Bitmap, 512px</span></li>
  <li><span class="ha-media ha-media--lg">${mark(64)}</span><span>Inline SVG</span></li>
</ul>`, { stage: 'doc-demo__stage--grid', note: 'The captions describe what each source is. All eight boxes have the same size and the same padding.' }),
        h2('Sizes'),
        demo(`
<span class="ha-media ha-media--xs"><img src="/demo-logos/ring-round.svg" alt="Extra small logo" width="96" height="96"></span>
<span class="ha-media ha-media--sm"><img src="/demo-logos/ring-round.svg" alt="Small logo" width="96" height="96"></span>
<span class="ha-media ha-media--md"><img src="/demo-logos/ring-round.svg" alt="Medium logo" width="96" height="96"></span>
<span class="ha-media ha-media--lg"><img src="/demo-logos/ring-round.svg" alt="Large logo" width="96" height="96"></span>
<span class="ha-media ha-media--xl"><img src="/demo-logos/ring-round.svg" alt="Extra large logo" width="96" height="96"></span>`, { note: '28, 40, 56, 80, and 120px. Set <code class="ha-inline-code">--ha-media-size</code> for any other size.' }),
        h2('Shapes'),
        demo(`
<span class="ha-media ha-media--lg ha-media--round"><img src="/demo-logos/glyph-transparent.svg" alt="Rounded square" width="64" height="64"></span>
<span class="ha-media ha-media--lg ha-media--circle"><img src="/demo-logos/glyph-transparent.svg" alt="Circle" width="64" height="64"></span>
<span class="ha-media ha-media--lg ha-media--square"><img src="/demo-logos/glyph-transparent.svg" alt="Square" width="64" height="64"></span>
<span class="ha-media ha-media--lg ha-media--wide"><img src="/demo-logos/wordmark-wide.svg" alt="Wide frame" width="240" height="60"></span>`, { note: 'Rounded square (the default), circle, square with small corners, and a 2:1 wide frame for horizontal logos.' }),
        h2('Backgrounds'),
        p(`The default surface is a faint tint of the text color over the surface, which sits quietly on both themes. A logo drawn in dark ink disappears on a dark theme, so put it on a plate with ${c('ha-media--plate')}, or set ${c('--ha-media-bg')} for one item.`),
        demo(`
<span class="ha-media ha-media--lg"><img src="/demo-logos/ink-dark.svg" alt="Dark logo on the default surface" width="64" height="64"></span>
<span class="ha-media ha-media--lg ha-media--plate"><img src="/demo-logos/ink-dark.svg" alt="Dark logo on a plate" width="64" height="64"></span>
<span class="ha-media ha-media--lg" style="--ha-media-bg:#fde68a"><img src="/demo-logos/ink-dark.svg" alt="Dark logo on a custom yellow" width="64" height="64"></span>
<span class="ha-media ha-media--lg ha-media--transparent"><img src="/demo-logos/glyph-transparent.svg" alt="Logo with no box" width="64" height="64"></span>`, { note: 'From the left: default (the dark logo is hard to see in dark theme), plate, a custom color, and no box at all. Switch the theme in the header to compare.' }),
        h2('Hairline and cover'),
        demo(`
<span class="ha-media ha-media--lg ha-media--transparent ha-media--edge"><img src="/demo-logos/tile-square.svg" alt="Logo with a hairline" width="96" height="96"></span>
<span class="ha-media ha-media--lg ha-media--edge"><img src="/demo-logos/tall.svg" alt="Tall logo with a hairline" width="40" height="100"></span>
<span class="ha-media ha-media--lg ha-media--cover"><img src="/icon-512.png" alt="Image that covers the box" width="512" height="512"></span>`, { note: 'The hairline is off by default. <code class="ha-inline-code">ha-media--edge</code> adds a 1px inner line that helps pale or transparent logos keep an edge. <code class="ha-inline-code">ha-media--cover</code> fills the box with no padding, for photos.' }),
        h2('Bare: the logo as designed'),
        p(`${c('ha-media--bare')} shows a logo in its natural shape, with no plate, no ring, no padding, and no clipping. A round icon stays round, a square tile keeps its own corners, and a transparent glyph sits on the page. The box is still a fixed size and the image is contained, so nothing stretches.`),
        demo(`
<ul class="ha-media-grid" role="list" style="width:100%">
  <li><span class="ha-media ha-media--bare ha-media--lg"><img src="/demo-logos/ring-round.svg" alt="" width="96" height="96"></span><span>Round</span></li>
  <li><span class="ha-media ha-media--bare ha-media--lg"><img src="/demo-logos/tile-square.svg" alt="" width="96" height="96"></span><span>Square tile</span></li>
  <li><span class="ha-media ha-media--bare ha-media--lg"><img src="/demo-logos/glyph-transparent.svg" alt="" width="64" height="64"></span><span>Transparent</span></li>
  <li><span class="ha-media ha-media--bare ha-media--lg"><img src="/demo-logos/tall.svg" alt="" width="40" height="100"></span><span>Tall, contained</span></li>
  <li><span class="ha-media ha-media--bare ha-media--lg">${mark(80)}</span><span>Inline SVG</span></li>
  <li><span class="ha-media ha-media--lg"><img src="/demo-logos/ring-round.svg" alt="" width="96" height="96"></span><span>Same logo, framed</span></li>
</ul>`, { note: 'The last item is the framed version of the first, for comparison.' }),
        callout('note', '<p>Use <code class="ha-inline-code">ha-media--bare</code> for app icons that are already designed. Use the framed media for favicons, wordmarks, and logos that need a surface to look finished. Bare combines with the size classes; shape and surface classes have no effect on it.</p>'),
        h2('In context'),
        demo(`
<ul class="ha-list ha-list--plain ha-list--divided" style="width:min(100%,420px)">
  <li class="ha-cluster"><span class="ha-media ha-media--sm"><img src="/demo-logos/ring-round.svg" alt="" width="96" height="96"></span><span><strong>Orbit</strong><br><span class="ha-small">Analytics</span></span></li>
  <li class="ha-cluster"><span class="ha-media ha-media--sm"><img src="/demo-logos/tile-square.svg" alt="" width="96" height="96"></span><span><strong>Leaf</strong><br><span class="ha-small">Sustainability reports</span></span></li>
  <li class="ha-cluster"><span class="ha-media ha-media--sm"><img src="/demo-logos/glyph-transparent.svg" alt="" width="64" height="64"></span><span><strong>Nova</strong><br><span class="ha-small">Design reviews</span></span></li>
</ul>`),
        cls([
          ['ha-media', 'The frame. Contains any img, svg, picture, or video.'],
          ['--xs, --sm, --md, --lg, --xl', 'Sizes: 28, 40, 56, 80, 120px.'],
          ['--round, --circle, --square, --wide', 'Shapes.'],
          ['--plate, --dark, --transparent, --ha-media-bg', 'Backgrounds.'],
          ['--bare', 'The logo in its natural shape: no plate, ring, padding, or clipping. For app icons.'],
          ['--edge', 'Optional inner hairline.'],
          ['--cover, --crisp, --natural', 'Photos, pixel-crisp tiny bitmaps, and natural image size.'],
          ['ha-media-grid', 'A responsive gallery list.'],
        ]),
        h2('Accessibility'),
        a11yList(['Decorative logos next to a name use <code class="ha-inline-code">alt=""</code>. A logo that is the only label needs real alt text.', 'Set <code class="ha-inline-code">width</code> and <code class="ha-inline-code">height</code> on images so nothing shifts while they load.', 'The default surface keeps a visible shape on both themes, but it is decoration. Do not rely on it to carry contrast for the logo itself.']),
        doDont(['Pass the original, uncropped logo.', 'Use a plate for dark-ink logos that must work in both themes.'], ['Stretch a logo to fill the box.', 'Add a colored ring around every logo by default.']),
      ].join('\n'),
    },
    {
      key: 'layout',
      title: 'Layout helpers',
      nav: 'Layout',
      description: 'Stack, cluster, grid, container sizes, aspect-ratio boxes, and divider variants for composing pages without custom CSS.',
      lede: 'Small layout primitives that cover most pages.',
      keywords: 'stack cluster grid container aspect ratio divider layout spacing flex responsive',
      source: SRC,
      body: [
        h2('Stack'),
        p('A vertical flow with one gap. Change the gap with <code class="ha-inline-code">ha-stack--sm</code> and <code class="ha-inline-code">ha-stack--lg</code>, or set <code class="ha-inline-code">--ha-stack-gap</code>.'),
        demo(`
<div class="ha-stack ha-stack--sm" style="width:200px"><span class="ha-tag">One</span><span class="ha-tag">Two</span><span class="ha-tag">Three</span></div>
<div class="ha-stack" style="width:200px"><span class="ha-tag">One</span><span class="ha-tag">Two</span><span class="ha-tag">Three</span></div>
<div class="ha-stack ha-stack--lg" style="width:200px"><span class="ha-tag">One</span><span class="ha-tag">Two</span><span class="ha-tag">Three</span></div>`, { note: 'Gaps of 8, 16, and 32px.' }),
        h2('Cluster'),
        p('A wrapping row that aligns items on their center line. Use it for tags, buttons, and meta.'),
        demo(`
<div class="ha-cluster ha-cluster--between" style="width:100%"><strong>Project Atlas</strong><span class="ha-cluster"><span class="ha-badge ha-badge--soft ha-badge--success">Live</span><button class="ha-button ha-button--secondary ha-button--sm" type="button">Share</button></span></div>
<div class="ha-cluster ha-cluster--center" style="width:100%"><span class="ha-tag">design</span><span class="ha-tag">tokens</span><span class="ha-tag">a11y</span><span class="ha-tag">css</span></div>`, { stage: 'doc-demo__stage--col' }),
        h2('Grid'),
        p('Fixed columns that collapse: four columns become two under 900px and one under 640px. Use <code class="ha-inline-code">ha-grid--auto</code> with <code class="ha-inline-code">--ha-min</code> to fit as many columns as the width allows.'),
        demo(`
<div class="ha-grid ha-grid--3" style="width:100%">
  <div class="ha-card"><h3 class="ha-card__title">Fast</h3><p class="ha-card__text">Small and quick.</p></div>
  <div class="ha-card"><h3 class="ha-card__title">Accessible</h3><p class="ha-card__text">Tested for contrast.</p></div>
  <div class="ha-card"><h3 class="ha-card__title">Flexible</h3><p class="ha-card__text">Any stack.</p></div>
</div>
<div class="ha-grid ha-grid--auto" style="--ha-min:120px;width:100%"><span class="ha-chip">One</span><span class="ha-chip">Two</span><span class="ha-chip">Three</span><span class="ha-chip">Four</span><span class="ha-chip">Five</span><span class="ha-chip">Six</span></div>`, { stage: 'doc-demo__stage--col', note: 'The first grid has three columns and stacks on phones. The second fits chips 120px wide.' }),
        h2('Container sizes'),
        demo(`
<div class="ha-container ha-container--sm" style="background:var(--ha-sunken);border-radius:12px;padding-block:10px"><span class="ha-caption">sm, 560px</span></div>
<div class="ha-container ha-container--md" style="background:var(--ha-sunken);border-radius:12px;padding-block:10px"><span class="ha-caption">md, 720px</span></div>
<div class="ha-container ha-container--lg" style="background:var(--ha-sunken);border-radius:12px;padding-block:10px"><span class="ha-caption">lg, 960px</span></div>
<div class="ha-container" style="background:var(--ha-sunken);border-radius:12px;padding-block:10px"><span class="ha-caption">default, 1120px</span></div>`, { stage: 'doc-demo__stage--col', note: 'Each bar is centered and capped at its width. They fill the stage on narrow screens.' }),
        h2('Aspect ratio'),
        demo(`
<div class="ha-aspect" style="width:min(100%,260px)"><img src="/icon-512.png" alt="Sixteen by nine" width="512" height="512"></div>
<div class="ha-aspect ha-aspect--square" style="width:min(100%,160px)"><img src="/icon-512.png" alt="Square" width="512" height="512"></div>
<div class="ha-aspect ha-aspect--portrait" style="width:min(100%,120px)"><img src="/icon-512.png" alt="Portrait" width="512" height="512"></div>`, { note: '16:9 (default), square, and 3:4. The image covers the box.' }),
        h2('Divider variants'),
        demo(`
<div style="width:100%">
  <hr class="ha-divider ha-divider--strong">
  <hr class="ha-divider ha-divider--dashed">
  <hr class="ha-divider ha-divider--dotted">
  <div class="ha-divider ha-divider--label" role="separator">or continue with</div>
</div>`, { stage: 'doc-demo__stage--grid', note: 'Strong, dashed, dotted, and a divider with a label.' }),
        cls([
          ['ha-stack, --sm, --lg', 'Vertical flow.'],
          ['ha-cluster, --between, --center, --end, --start', 'Wrapping row.'],
          ['ha-grid, --2, --3, --4, --auto', 'Responsive grid.'],
          ['ha-container, --sm, --md, --lg, --xl, --fluid', 'Width caps with gutters.'],
          ['ha-aspect, --square, --4x3, --portrait, --wide, --contain', 'Aspect ratio boxes.'],
          ['ha-divider, --strong, --dashed, --dotted, --label, --fade, --vertical', 'Dividers.'],
        ]),
        callout('tip', '<p>These helpers are intentionally few. For anything else, write your own CSS. Halora sits in a cascade layer, so your unlayered styles always win.</p>'),
      ].join('\n'),
    },
  ];
}
