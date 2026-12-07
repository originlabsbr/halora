import { a11yList, callout, code, demo, doDont, h2, h3, ic, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/components-b.mjs';

export function componentsB() {
  return [
    {
      key: 'dialog',
      title: 'Dialog',
      description: 'A modal dialog on the native dialog element in three sizes, full screen on phones, with focus restore, Escape, backdrop click, and an optional hash deep link.',
      lede: 'The browser does the hard parts. Halora adds the look and the small conveniences.',
      keywords: 'modal native dialog showModal focus backdrop escape hash deep link',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<button class="ha-button ha-button--primary" type="button" data-ha-dialog-open="demo-dialog">Open dialog</button>
<button class="ha-button ha-button--secondary" type="button" data-ha-dialog-open="demo-dialog-sm">Small dialog</button>

<dialog class="ha-dialog" id="demo-dialog" aria-labelledby="demo-dialog-title">
  <div class="ha-dialog__header">
    <h2 class="ha-dialog__title" id="demo-dialog-title">Invite teammates</h2>
    <button class="ha-icon-button ha-icon-button--sm ha-icon-button--plain" type="button" data-ha-dialog-close aria-label="Close dialog">${icons.close}</button>
  </div>
  <div class="ha-dialog__body">
    <p>Press Escape, click the backdrop, or use the close button. Focus returns to the button that opened this dialog.</p>
  </div>
  <div class="ha-dialog__footer">
    <button class="ha-button ha-button--secondary" type="button" data-ha-dialog-close>Cancel</button>
    <button class="ha-button ha-button--primary" type="button" data-ha-dialog-close>Done</button>
  </div>
</dialog>

<dialog class="ha-dialog ha-dialog--sm" id="demo-dialog-sm" aria-labelledby="demo-dialog-sm-title">
  <div class="ha-dialog__header">
    <h2 class="ha-dialog__title" id="demo-dialog-sm-title">Small</h2>
    <button class="ha-icon-button ha-icon-button--sm ha-icon-button--plain" type="button" data-ha-dialog-close aria-label="Close dialog">${icons.close}</button>
  </div>
  <div class="ha-dialog__body"><p>A 440px dialog for short confirmations.</p></div>
</dialog>`, { note: 'Wire it with <code class="ha-inline-code">initDialogs()</code>. The docs site already calls it on every page.' }),
        h2('Sizes'),
        table(['Modifier', 'Width'], [['ha-dialog--sm', '440px'], ['(default)', '640px'], ['ha-dialog--lg', '1000px, 90% of the viewport height'], ['Under 640px', 'Full screen, 100vw by 100dvh, square corners, stacked footer buttons']], { mono: [0] }),
        h2('Behavior'),
        code('js', `
import { initDialogs, openDialog, closeDialog } from '@originlabsbr/halora/dialog';

// buttons with data-ha-dialog-open="id" and data-ha-dialog-close
const stop = initDialogs({ hash: true });

// or by hand
const dialog = document.getElementById('invite');
openDialog(dialog, { trigger: document.getElementById('open-invite') });
closeDialog(dialog);`),
        p(`With ${ic('hash: true')}, <code class="ha-inline-code">#invite</code> opens the dialog with that id on load and on navigation, the URL updates when it opens, and the hash clears when it closes.`),
        h2('Accessibility'),
        a11yList([
          'Use <code class="ha-inline-code">aria-labelledby</code> pointing at the title.',
          '<code class="ha-inline-code">showModal()</code> makes the rest of the page inert and traps focus. Escape closes it.',
          'Focus returns to the opener. The behavior records the trigger and restores it on close.',
          'Page scroll is locked with <code class="ha-inline-code">html:has(dialog[open])</code>, with an <code class="ha-inline-code">ha-scroll-lock</code> fallback class.',
          'The dialog background is opaque even on brands with translucent surfaces.',
        ]),
        cls([['ha-dialog, --sm, --lg', 'The element and sizes.'], ['ha-dialog__header, __title, __body, __footer', 'Parts. The body scrolls, the header and footer do not.']]),
        doDont(['Give every dialog a visible title and a close button.', 'Use it for focused tasks and short reads.'], ['Open a dialog on page load.', 'Nest dialogs.']),
      ].join('\n'),
    },
    {
      key: 'page-lights',
      title: 'Page lights and glows',
      nav: 'Page lights',
      description: 'Fixed radial lights behind the page and a hero glow that fade to transparent inside their own box, with phone-safe sizing.',
      lede: 'Soft light that never ends in a visible edge.',
      keywords: 'glow halo gradient background fixed radial transparent particles',
      source: SRC,
      body: [
        h2('Page lights'),
        p(`One fixed layer behind the content. Three radial gradients with eased stops, so each one reaches fully transparent inside its own box with no banding ring. Put it first in ${ic('<body>')}. The base layer paints the canvas color on ${ic('<html>')}, so the lights show above it and below the content.`),
        demo(`<div class="dm-lights"><div class="ha-page-lights" aria-hidden="true"></div></div>`, { stage: 'doc-demo__stage--grid', note: 'In a page, use <code class="ha-inline-code">position: fixed</code>, which is the default. Here it is scoped to the box.' }),
        code('html', `<body>
  <div class="ha-page-lights" aria-hidden="true"></div>
  ...
</body>`),
        h2('Hero glow'),
        p('For a halo behind a hero, put <code class="ha-glow"></code> inside a positioned, isolated parent. The gradient uses <code class="ha-inline-code">closest-side</code> so the fade finishes inside the box. Size it with <code class="ha-inline-code">--ha-glow-w</code> and <code class="ha-inline-code">--ha-glow-h</code>; it is capped to 100vw and 80vmax so it never causes horizontal scroll.'.replace('<code class="ha-glow"></code>', '<code class="ha-inline-code">.ha-glow</code>')),
        demo(`
<div style="position:relative;isolation:isolate;width:100%;height:240px;display:grid;place-items:center;border-radius:16px;overflow:hidden">
  <div class="ha-glow" style="--ha-glow-w:520px;--ha-glow-h:260px" aria-hidden="true"></div>
  <p class="ha-h2" style="text-align:center">Halo</p>
</div>`, { stage: 'doc-demo__stage--grid' }),
        callout('warn', '<p>Never clip a glow with <code class="ha-inline-code">overflow: hidden</code> at a visible boundary. The demo above clips only at the edge of its own box, where the glow is already transparent.</p>'),
        h2('Rules for edge-free light'),
        a11yList([
          'Prefer one fixed <code class="ha-inline-code">.ha-page-lights</code> layer for all ambient light. It fills the viewport and every gradient is transparent well inside it.',
          'No ancestor of a glow may clip it at a visible boundary: no <code class="ha-inline-code">overflow: hidden</code> or <code class="ha-inline-code">overflow: clip</code> on a section the glow crosses.',
          'No later section may paint an opaque background over it. A section that needs a solid background should use a translucent one, or sit above the lights by design, never half covering a glow.',
          'Do not create a stacking context that lifts a later section\'s background above the glow. Keep the glow in the same stacking context as the content it lights.',
          'Per-section halos are optional. If you use one, <code class="ha-inline-code">.ha-glow</code> fades to transparent inside its own box, so give the box room and do not crop it.',
          'A light placed inside a clipped card (a preview frame, a scoped demo) needs its own fade mask, otherwise the card edge cuts it. Check a screenshot at 320px with and without the lights.',
        ]),
        h2('Particles'),
        p(`${ic('.ha-particles')} is the canvas the particles behavior draws into. See <a href="/behaviors/particles/">Particles</a>.`),
        cls([['ha-page-lights', 'Fixed lights behind content.'], ['ha-glow', 'Hero halo. Uses --ha-halo and --ha-halo-soft.'], ['ha-particles', 'Fixed canvas for the particles field.']]),
        h2('Mobile'),
        a11yList(['The lights are sized in percentages of the viewport, so they scale from 320px up.', 'No section boundary clips them. If scrolling feels heavy on a low-end phone, remove per-section halos and keep the one fixed layer.']),
      ].join('\n'),
    },
    {
      key: 'divider-link',
      title: 'Divider and link',
      nav: 'Divider and link',
      description: 'Horizontal, faded, and vertical dividers, link styles with accessible accent text, and a link with an animated arrow.',
      lede: 'Small pieces that finish a page.',
      keywords: 'hr separator anchor link arrow',
      source: SRC,
      body: [
        h2('Divider'),
        demo(`
<div style="width:100%">
  <hr class="ha-divider">
  <hr class="ha-divider ha-divider--fade">
  <p>Docs<span class="ha-divider ha-divider--vertical" role="presentation"></span>Blog<span class="ha-divider ha-divider--vertical" role="presentation"></span>GitHub</p>
</div>`, { stage: 'doc-demo__stage--grid' }),
        h2('Links'),
        demo(`
<a class="ha-link" href="#">Accent link</a>
<a class="ha-link ha-link--subtle" href="#">Subtle link</a>
<a class="ha-link ha-link--plain" href="#">Plain until hover</a>`, { note: 'Accent links use <code class="ha-inline-code">accent-text</code>, which passes AA on the canvas. The underline is always present on the accent link so color is not the only cue.' }),
        h2('Link with an arrow'),
        demo(`
<a class="ha-link-arrow" href="#">Read the guide${icons.arrow}</a>
<a class="ha-link-arrow" href="#">View all releases${icons.chevronRight}</a>`, { note: 'Hover or focus a link: the arrow moves 3px to the right. It stays still under reduced motion.' }),
        p('More dividers (dashed, dotted, with a label) are on the <a href="/components/layout/">Layout</a> page. Inputs are in <a href="/components/input/">Forms</a> and key caps in <a href="/components/badge/">Badge and kbd</a>.'),
        cls([['ha-divider, --fade, --vertical', 'Rules.'], ['ha-link, --subtle, --plain', 'Link styles.'], ['ha-link-arrow', 'A link with a trailing icon that nudges on hover.']]),
      ].join('\n'),
    },
    {
      key: 'code',
      title: 'Code',
      description: 'Code blocks with a header bar and copy button slot, inline code, and token classes for syntax colors that pass AA in both themes and brands.',
      lede: 'A readable code block in both themes.',
      keywords: 'pre syntax highlight token prism inline code copy',
      source: SRC,
      body: [
        h2('Block'),
        demo(`
<figure class="ha-code" style="width:100%;margin:0">
  <div class="ha-code__bar"><span>app.js</span></div>
  <pre tabindex="0"><code><span class="ha-tok-keyword">import</span> <span class="ha-tok-punct">{</span> initTheme <span class="ha-tok-punct">}</span> <span class="ha-tok-keyword">from</span> <span class="ha-tok-string">'@originlabsbr/halora/theme'</span><span class="ha-tok-punct">;</span>
<span class="ha-tok-comment">// use your own storage key</span>
<span class="ha-tok-function">initTheme</span><span class="ha-tok-punct">({</span> storageKey<span class="ha-tok-punct">:</span> <span class="ha-tok-string">'theme'</span> <span class="ha-tok-punct">});</span></code></pre>
</figure>`, { stage: 'doc-demo__stage--grid', title: 'HTML' }),
        p('Give the <code class="ha-inline-code">pre</code> <code class="ha-inline-code">tabindex="0"</code> so keyboard users can scroll long lines. Add your own copy button inside <code class="ha-code__bar">.ha-code__bar</code>; this site uses an <code class="ha-inline-code">ha-icon-button</code>.'.replace('<code class="ha-code__bar">.ha-code__bar</code>', '<code class="ha-inline-code">.ha-code__bar</code>')),
        h2('Inline code'),
        demo(`<p>Set <code class="ha-inline-code">data-theme</code> on the root element.</p>`),
        h2('Token classes'),
        table(['Class', 'Prism equivalent', 'Token'], [['ha-tok-keyword', '.token.keyword, .tag, .selector', 'code-keyword'], ['ha-tok-string', '.token.string, .attr-value', 'code-string'], ['ha-tok-function', '.token.function, .class-name', 'code-function'], ['ha-tok-number', '.token.number, .boolean', 'code-number'], ['ha-tok-constant', '.token.property, .attr-name, .variable', 'code-constant'], ['ha-tok-comment', '.token.comment', 'code-comment'], ['ha-tok-punct', '.token.punctuation, .operator', 'code-punct']], { mono: [0] }),
        p('Inside <code class="ha-inline-code">.ha-code</code> and <code class="ha-inline-code">.ha-prose</code>, Prism and Gatsby Remark class names are styled too, so a Prism-based blog can adopt the colors without any extra class.'),
        h2('Accessibility'),
        a11yList(['Every token color reaches 4.5:1 on the code background in light and dark, for every brand. The contrast gate checks them.', 'Never rely on color alone to carry meaning in code samples.']),
      ].join('\n'),
    },
    {
      key: 'prose',
      title: 'Prose',
      description: 'Article typography for long reading: 18px text, 1.7 line height, a 68 character measure, and styled lists, quotes, tables, images, and code.',
      lede: 'Typography for articles, docs, and any long-form page.',
      keywords: 'article blog typography reading measure markdown content',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<article class="ha-prose">
  <h2>Why a design system</h2>
  <p>Long reading needs a calm page. The text is <strong>18px</strong> with a <a href="#">1.7 line height</a>, and lines stop near 68 characters.</p>
  <blockquote><p>Good defaults are a kindness to the next person.</p></blockquote>
  <h3>A list</h3>
  <ul><li>Headings keep their rhythm.</li><li>Links use accent text, underlined.</li></ul>
  <p>Inline <code>code</code> and blocks both follow the active theme.</p>
  <table><thead><tr><th>Token</th><th>Value</th></tr></thead><tbody><tr><td>measure</td><td>68ch</td></tr></tbody></table>
</article>`, { stage: 'doc-demo__stage--grid' }),
        cls([['ha-prose', 'Wrap rendered markdown. Child elements are styled by tag.']]),
        a11yList(['Body copy is 18px, 17px under 600px. Quotes use muted color, which passes AA.', 'Tables scroll horizontally when they are wider than the column. Keep them focusable if they hold important data.', 'Images get a 16px radius. Always provide alt text.']),
        callout('tip', '<p>Prism and Gatsby Remark output is colored inside <code class="ha-inline-code">.ha-prose</code> with no extra class. The token colors follow the theme and the brand.</p>'),
      ].join('\n'),
    },
  ];
}
