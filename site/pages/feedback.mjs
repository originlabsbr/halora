import { a11yList, callout, code, demo, doDont, h2, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/feedback.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

export function feedbackPages() {
  return [
    {
      key: 'alert',
      title: 'Alert and callout',
      nav: 'Alert',
      description: 'Inline alerts in info, success, warning, and danger tones, with a title, a dismiss button, and a callout style with a thick leading edge.',
      lede: 'A message that stays in the page, in four tones, readable in both themes.',
      keywords: 'banner notice message info success warning danger error callout status',
      source: SRC,
      body: [
        h2('Tones'),
        p(`Each tone sets the icon color and a 1px outline. The body text stays in ${c('text')} and ${c('muted')}, so contrast does not depend on the tone color.`),
        demo(`
<div class="ha-alert ha-alert--info" role="status">${icons.info}<div class="ha-alert__body"><strong class="ha-alert__title">Heads up</strong><p>Your trial ends in 3 days. Add a payment method to keep your projects.</p></div></div>
<div class="ha-alert ha-alert--success" role="status">${icons.checkCircle}<div class="ha-alert__body"><strong class="ha-alert__title">Changes saved</strong><p>Your profile was updated.</p></div></div>
<div class="ha-alert ha-alert--warning" role="status">${icons.warn}<div class="ha-alert__body"><strong class="ha-alert__title">Storage almost full</strong><p>You have used 92 percent of your plan.</p></div></div>
<div class="ha-alert ha-alert--danger" role="alert">${icons.xCircle}<div class="ha-alert__body"><strong class="ha-alert__title">Payment failed</strong><p>Your card was declined. Update it to avoid losing access.</p></div></div>`, { stage: 'doc-demo__stage--col' }),
        h2('With an action and a dismiss button'),
        demo(`
<div class="ha-alert ha-alert--info" role="status" id="al-dismiss">
  ${icons.info}
  <div class="ha-alert__body">
    <strong class="ha-alert__title">A new version is available</strong>
    <p>Version 2.4 adds dark mode for charts.</p>
    <div class="ha-cluster"><a class="ha-link-arrow" href="#">See what changed${icons.arrow}</a></div>
  </div>
  <button type="button" class="ha-icon-button ha-icon-button--sm ha-icon-button--plain ha-alert__close" aria-label="Dismiss" data-demo-dismiss="al-dismiss">${icons.close}</button>
</div>`, { stage: 'doc-demo__stage--col', note: 'The dismiss button is live. Reload the page to bring it back.' }),
        h2('Callout'),
        p(`${c('ha-alert--callout')} swaps the outline for a 4px leading edge. Use it for notes inside long-form content.`),
        demo(`
<div class="ha-alert ha-alert--callout ha-alert--warning">${icons.warn}<div class="ha-alert__body"><strong class="ha-alert__title">Breaking change</strong><p>The default export was renamed in 2.0.</p></div></div>
<div class="ha-alert ha-alert--callout ha-alert--success">${icons.checkCircle}<div class="ha-alert__body"><strong class="ha-alert__title">Tip</strong><p>Pin a version in production.</p></div></div>`, { stage: 'doc-demo__stage--col' }),
        cls([
          ['ha-alert, --info, --success, --warning, --danger', 'The alert and its tone.'],
          ['ha-alert--callout', 'Leading edge instead of an outline.'],
          ['ha-alert__body, __title, __icon, __close', 'Parts. A direct svg child is treated as the icon.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'Use <code class="ha-inline-code">role="status"</code> for information and <code class="ha-inline-code">role="alert"</code> only for errors that need immediate attention.',
          'The tone is always written in the title or text. The icon and color are reinforcement.',
          'Title and body text reach 4.5:1 on the tinted background in every theme and brand. The contrast gate tests the tint.',
          'A dismiss button needs an <code class="ha-inline-code">aria-label</code>. Move focus somewhere sensible when the alert disappears.',
        ]),
        doDont(['Say what happened and what to do next.', 'Use warning for things that can still be fixed.'], ['Stack more than two alerts.', 'Use danger for neutral notices.']),
      ].join('\n'),
    },
    {
      key: 'toast',
      title: 'Toast',
      description: 'A transient notification with a tiny JavaScript helper: tones, auto dismissal that pauses on hover and focus, and a polite live region.',
      lede: 'A short message that confirms an action and goes away on its own.',
      keywords: 'snackbar notification message temporary toast helper live region',
      source: SRC,
      body: [
        h2('Try it'),
        p(`${c('toast()')} creates the region and the toast for you. Each button below calls it with different options.`),
        demo(`
<button class="ha-button ha-button--secondary" type="button" data-demo-toast="info">Info toast</button>
<button class="ha-button ha-button--secondary" type="button" data-demo-toast="success">Success toast</button>
<button class="ha-button ha-button--secondary" type="button" data-demo-toast="warning">Warning toast</button>
<button class="ha-button ha-button--secondary" type="button" data-demo-toast="danger">Danger toast</button>
<button class="ha-button ha-button--ghost" type="button" data-demo-toast="sticky">Stays until closed</button>`, { note: 'Toasts appear at the bottom right and stack up to four. Hover or focus a toast to pause its timer.' }),
        code('js', `
import { toast } from '@originlabsbr/halora/toast';

toast({ title: 'Project saved', text: 'Your changes are live.', tone: 'success' });

// stays until dismissed
const t = toast({ title: 'Upload paused', text: 'Reconnect to continue.', tone: 'warning', duration: 0 });
t.dismiss();`),
        h2('Static markup'),
        p('You can also render a toast yourself, for example from a server. Put it inside <code class="ha-inline-code">.ha-toast-region</code>.'),
        demo(`
<div class="ha-toast ha-toast--success" role="status" style="animation:none;max-width:380px">
  <div class="ha-toast__body"><strong class="ha-toast__title">Invite sent</strong><span class="ha-toast__text">We emailed ada@example.com.</span></div>
  <button type="button" class="ha-icon-button ha-icon-button--sm ha-icon-button--plain ha-toast__close" aria-label="Dismiss notification">${icons.close}</button>
</div>
<div class="ha-toast ha-toast--danger" role="alert" style="animation:none;max-width:380px">
  <div class="ha-toast__body"><strong class="ha-toast__title">Could not save</strong><span class="ha-toast__text">Check your connection and try again.</span></div>
  <button type="button" class="ha-icon-button ha-icon-button--sm ha-icon-button--plain ha-toast__close" aria-label="Dismiss notification">${icons.close}</button>
</div>`, { stage: 'doc-demo__stage--col' }),
        cls([
          ['ha-toast-region, --top', 'Fixed container in a corner. The helper creates it.'],
          ['ha-toast, --success, --warning, --danger', 'The toast. Info is the default.'],
          ['ha-toast__body, __title, __text, __close', 'Parts.'],
        ]),
        h2('Options'),
        table(['Option', 'Default', 'Description'], [['title', '""', 'Bold first line.'], ['text', '""', 'Secondary line.'], ['tone', '"info"', 'info, success, warning, or danger.'], ['duration', '5000', 'Milliseconds. 0 keeps the toast until it is dismissed.'], ['dismissible', 'true', 'Shows the close button.'], ['position', '"bottom"', '"bottom" or "top".']], { mono: [0] }),
        h2('Accessibility'),
        a11yList([
          'Danger toasts use <code class="ha-inline-code">role="alert"</code>. The rest use <code class="ha-inline-code">role="status"</code>, which is polite.',
          'The timer pauses on hover and on keyboard focus, and the close button is a real button.',
          'Five seconds is a minimum. People who read slowly need more, so never put the only copy of important information in a toast.',
          'The region is labelled "Notifications" and the toast text is set with <code class="ha-inline-code">textContent</code>, so it is never parsed as HTML.',
        ]),
        callout('warn', '<p>Do not use a toast for errors that block the task. Use an inline <a href="/components/alert/">alert</a> next to the thing that failed.</p>'),
      ].join('\n'),
    },
    {
      key: 'progress',
      title: 'Progress, spinner, and skeleton',
      nav: 'Progress and loading',
      description: 'Determinate and indeterminate progress bars, spinners in three sizes, and skeleton placeholders that stop moving under reduced motion.',
      lede: 'Three ways to say that something is loading.',
      keywords: 'loading progress bar spinner skeleton placeholder shimmer indeterminate',
      source: SRC,
      body: [
        h2('Progress bar'),
        p(`The native ${c('progress')} element works without any script. For custom markup, use ${c('role="progressbar"')} and set ${c('--ha-value')}.`),
        demo(`
<div class="ha-field" style="width:min(100%,420px)">
  <label class="ha-field__label" for="pg-native">Uploading report.pdf, 65 percent</label>
  <progress class="ha-progress" id="pg-native" max="100" value="65"></progress>
</div>
<div class="ha-field" style="width:min(100%,420px)">
  <span class="ha-field__label" id="pg-custom-l">Storage used, 82 percent</span>
  <div class="ha-progress ha-progress--lg" role="progressbar" aria-labelledby="pg-custom-l" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82"><span class="ha-progress__bar" style="--ha-value:82"></span></div>
</div>
<div class="ha-field" style="width:min(100%,420px)">
  <span class="ha-field__label" id="pg-ind-l">Preparing your workspace</span>
  <div class="ha-progress ha-progress--indeterminate" role="progressbar" aria-labelledby="pg-ind-l"><span class="ha-progress__bar"></span></div>
</div>`, { stage: 'doc-demo__stage--col', note: 'The third bar has no value, so it sweeps. Under reduced motion or the pause switch it rests at the start.' }),
        h2('Spinner'),
        demo(`
<span class="ha-spinner ha-spinner--sm" role="status" aria-label="Loading"></span>
<span class="ha-spinner" role="status" aria-label="Loading"></span>
<span class="ha-spinner ha-spinner--lg" role="status" aria-label="Loading"></span>
<span class="ha-cluster"><span class="ha-spinner ha-spinner--sm" aria-hidden="true"></span><span>Syncing changes</span></span>`),
        h2('Skeleton'),
        p('A placeholder with the shape of the content to come. The sweep stops under reduced motion and the pause switch.'),
        demo(`
<div class="ha-card" style="width:min(100%,360px)" role="group" aria-busy="true" aria-label="Loading project">
  <div class="ha-card__header"><span class="ha-skeleton ha-skeleton--circle" style="width:48px"></span><div style="flex:1"><span class="ha-skeleton ha-skeleton--text" style="width:60%"></span><span class="ha-skeleton ha-skeleton--text" style="width:35%"></span></div></div>
  <span class="ha-skeleton ha-skeleton--block"></span>
  <span class="ha-skeleton ha-skeleton--text"></span>
  <span class="ha-skeleton ha-skeleton--text" style="width:80%"></span>
</div>`),
        cls([
          ['ha-progress, --lg, --indeterminate', 'Bar. Use on a progress element or a div with role progressbar.'],
          ['ha-progress__bar', 'The fill of a custom bar. Set --ha-value from 0 to 100.'],
          ['ha-spinner, --sm, --lg', 'Ring spinner, 16, 24, and 40px.'],
          ['ha-skeleton, --text, --circle, --block', 'Placeholders.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'Label every progress bar and give it a current value. An indeterminate bar omits <code class="ha-inline-code">aria-valuenow</code>.',
          'A spinner on its own needs <code class="ha-inline-code">role="status"</code> and a label. Next to text, hide it with <code class="ha-inline-code">aria-hidden</code>.',
          'Mark the container of skeletons with <code class="ha-inline-code">aria-busy="true"</code> and remove it when the content arrives.',
          'Animations stop under <code class="ha-inline-code">prefers-reduced-motion</code> and the pause switch.',
        ]),
      ].join('\n'),
    },
    {
      key: 'empty-state',
      title: 'Empty state',
      description: 'A centered empty state with an icon tile, a title, a short explanation, and a clear next action.',
      lede: 'When there is nothing to show, say why and what to do.',
      keywords: 'empty zero blank no results placeholder inbox',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<div class="ha-empty">
  <span class="ha-icon-tile ha-icon-tile--lg">${icons.inbox}</span>
  <h3 class="ha-empty__title">No messages yet</h3>
  <p class="ha-empty__text">When customers write to you, their messages will show up here.</p>
  <div class="ha-button-group ha-button-group--center">
    <button class="ha-button ha-button--primary" type="button">${icons.plus}New message</button>
    <button class="ha-button ha-button--ghost" type="button">Import contacts</button>
  </div>
</div>`, { stage: 'doc-demo__stage--center' }),
        h2('Inside a card'),
        demo(`
<div class="ha-card ha-card--glass" style="width:100%">
  <div class="ha-empty">
    <span class="ha-icon-tile">${icons.search}</span>
    <h3 class="ha-empty__title">No results for "invoice 2019"</h3>
    <p class="ha-empty__text">Check the spelling or try a broader search.</p>
  </div>
</div>`, { stage: 'doc-demo__stage--col' }),
        cls([['ha-empty, __title, __text, __actions', 'Centered stack, 440px at most.']]),
        h2('Accessibility'),
        a11yList(['Use a heading at the right level for the page. The title above is an h3 inside a section.', 'The icon is decorative. Give the empty state a heading that explains the situation by itself.', 'Offer one clear primary action. A second action should look quieter.']),
        doDont(['Explain why it is empty and what happens next.', 'Link to the next action.'], ['Write "No data".', 'Leave the area blank.']),
      ].join('\n'),
    },
    {
      key: 'tooltip',
      title: 'Tooltip',
      description: 'A tooltip built with CSS and a small accessible behavior that wires aria-describedby and dismisses with Escape, meeting WCAG 1.4.13.',
      lede: 'Short, optional hints on hover and keyboard focus.',
      keywords: 'hint popover hover focus describedby escape tooltip',
      source: SRC,
      body: [
        h2('Example'),
        p('Hover or focus the buttons. Press Escape while a tooltip is open to dismiss it. Move the pointer onto the tooltip itself and it stays.'),
        demo(`
<span class="ha-tooltip-wrap">
  <button class="ha-icon-button" type="button" aria-label="Copy link">${icons.copy}</button>
  <span class="ha-tooltip" role="tooltip" id="tt-copy">Copy link</span>
</span>
<span class="ha-tooltip-wrap">
  <button class="ha-button ha-button--secondary" type="button">Export</button>
  <span class="ha-tooltip ha-tooltip--below" role="tooltip" id="tt-export">Download as CSV, 3 MB</span>
</span>
<button class="ha-icon-button ha-icon-button--plain" type="button" aria-label="Notifications" data-ha-tooltip="Turn on notifications">${icons.bell}</button>`, { stage: 'doc-demo__stage--center doc-demo__stage--tall', note: 'The first two use hand-written markup. The third uses <code class="ha-inline-code">data-ha-tooltip</code> and the behavior builds the tooltip for you.' }),
        code('js', `
import { initTooltips } from '@originlabsbr/halora/tooltip';

initTooltips(); // links aria-describedby, handles Escape, builds [data-ha-tooltip]`),
        cls([
          ['ha-tooltip-wrap', 'Positioned wrapper around the trigger and the tooltip.'],
          ['ha-tooltip, --below', 'The bubble. Above the trigger by default.'],
          ['data-ha-tooltip="text"', 'Shorthand. The behavior wraps the element and creates the tooltip.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'The trigger gets <code class="ha-inline-code">aria-describedby</code> pointing at the tooltip, so screen readers read it after the name.',
          'Escape dismisses it without moving focus. It returns when the pointer or focus leaves and comes back.',
          'It is hoverable and persistent, as WCAG 1.4.13 asks. It never disappears while the pointer is over it.',
          'Never put essential information, links, or buttons in a tooltip. Touch users do not see it. Use a popover or a dialog for that.',
          'The bubble is the inverse of the page: <code class="ha-inline-code">canvas</code> text on <code class="ha-inline-code">text</code>, which is at least 15:1.',
        ]),
        doDont(['Keep it under about 8 words.', 'Use it to name an icon-only control or add a small hint.'], ['Hide required instructions in a tooltip.', 'Put interactive content inside it.']),
      ].join('\n'),
    },
  ];
}
