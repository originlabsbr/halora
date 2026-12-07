import { a11yList, callout, code, demo, doDont, h2, ic, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/forms.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

export function formPages() {
  return [
    {
      key: 'input',
      title: 'Input, textarea, and select',
      nav: 'Input and select',
      description: 'Text inputs, textareas, and selects with sizes, invalid, disabled, and read-only states, an icon inside the field, and input groups with addons and buttons.',
      lede: 'Native form controls with a consistent look, visible focus, and a 48px touch target.',
      keywords: 'text field textarea select dropdown input group addon icon search invalid disabled readonly',
      source: SRC,
      body: [
        h2('Text input'),
        p(`Use the real ${c('input')} element and pair it with a label. The default control is 48px tall with a 12px radius. Add ${c('ha-input--pill')} for a fully round search field.`),
        demo(`
<div class="ha-field" style="width:min(100%,360px)">
  <label class="ha-field__label" for="in-name">Full name</label>
  <input class="ha-input" id="in-name" type="text" placeholder="Ada Lovelace" autocomplete="name">
</div>
<div class="ha-field" style="width:min(100%,360px)">
  <label class="ha-field__label" for="in-search">Search</label>
  <input class="ha-input ha-input--pill" id="in-search" type="search" placeholder="Search projects">
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Sizes'),
        demo(`
<input class="ha-input ha-input--sm" type="text" aria-label="Small input" placeholder="Small, 40px" style="width:min(100%,220px)">
<input class="ha-input" type="text" aria-label="Medium input" placeholder="Medium, 48px" style="width:min(100%,220px)">
<input class="ha-input ha-input--lg" type="text" aria-label="Large input" placeholder="Large, 56px" style="width:min(100%,220px)">`),
        h2('States'),
        p(`Invalid is set with ${c('aria-invalid="true"')}, which draws a 2px danger outline. Disabled and read-only controls look different from the default one.`),
        demo(`
<div class="ha-field" style="width:min(100%,260px)"><label class="ha-field__label" for="st-default">Default</label><input class="ha-input" id="st-default" value="hello@example.com"></div>
<div class="ha-field" style="width:min(100%,260px)"><label class="ha-field__label" for="st-invalid">Invalid</label><input class="ha-input" id="st-invalid" value="hello@" aria-invalid="true"></div>
<div class="ha-field" style="width:min(100%,260px)"><label class="ha-field__label" for="st-disabled">Disabled</label><input class="ha-input" id="st-disabled" value="Not editable" disabled></div>
<div class="ha-field" style="width:min(100%,260px)"><label class="ha-field__label" for="st-readonly">Read only</label><input class="ha-input" id="st-readonly" value="API key" readonly></div>`),
        h2('Textarea'),
        demo(`
<div class="ha-field" style="width:min(100%,460px)">
  <label class="ha-field__label" for="ta-msg">Message</label>
  <textarea class="ha-textarea" id="ta-msg" rows="4" placeholder="Tell us what you are building"></textarea>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Select'),
        p('A native select with a custom chevron. The chevron follows the text color, so it passes contrast in both themes. The options list is drawn by the browser.'),
        demo(`
<div class="ha-field" style="width:min(100%,300px)">
  <label class="ha-field__label" for="sel-plan">Plan</label>
  <select class="ha-select" id="sel-plan">
    <option>Starter</option>
    <option selected>Team</option>
    <option>Enterprise</option>
  </select>
</div>
<div class="ha-field" style="width:min(100%,300px)">
  <label class="ha-field__label" for="sel-sm">Small select</label>
  <select class="ha-select ha-select--sm" id="sel-sm"><option>Last 7 days</option><option>Last 30 days</option></select>
</div>`),
        h2('Icon inside the field'),
        demo(`
<div class="ha-input-icon" style="width:min(100%,360px)">
  ${icons.search}
  <input class="ha-input" type="search" aria-label="Search documents" placeholder="Search documents">
</div>
<div class="ha-input-icon" style="width:min(100%,360px)">
  ${icons.mail}
  <input class="ha-input" type="email" aria-label="Email address" placeholder="you@example.com" autocomplete="email">
</div>`),
        h2('Input group'),
        p('Attach text, an icon, or a button to an input. The group joins the corners and keeps one focus ring on the input.'),
        demo(`
<div class="ha-input-group" style="width:min(100%,420px)">
  <span class="ha-input-group__addon">https://</span>
  <input class="ha-input" type="text" aria-label="Site address" placeholder="acme.com">
</div>
<div class="ha-input-group" style="width:min(100%,420px)">
  <input class="ha-input" type="email" aria-label="Email for the newsletter" placeholder="you@example.com">
  <button class="ha-button ha-button--primary" type="button">Subscribe</button>
</div>
<div class="ha-input-group" style="width:min(100%,420px)">
  <span class="ha-input-group__addon">${icons.search}</span>
  <input class="ha-input" type="text" aria-label="Filter" placeholder="Filter by name">
  <span class="ha-input-group__addon">12 results</span>
</div>`, { stage: 'doc-demo__stage--col' }),
        cls([
          ['ha-input, ha-textarea, ha-select', 'The controls.'],
          ['ha-input--pill', 'Fully round single-line input.'],
          ['ha-input--sm, --lg, ha-select--sm, --lg', 'Sizes: 40px and 56px.'],
          ['aria-invalid="true", .is-invalid', 'Invalid outline.'],
          ['ha-input-icon', 'Wrapper that places an svg inside the field.'],
          ['ha-input-group, __addon', 'A group with attached text, icons, or buttons.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'Every control has a visible label, or an <code class="ha-inline-code">aria-label</code> when the design has none. Placeholder text is not a label.',
          'Placeholder and help text use <code class="ha-inline-code">faint</code> and <code class="ha-inline-code">muted</code>, which reach 4.5:1 on the field background.',
          'The invalid outline is 2px and is paired with an error message in text. Color is never the only signal.',
          'Fields are 48px tall (40px for small). Font size is 16px, so iOS does not zoom on focus.',
        ]),
        doDont(['Use the right <code>type</code> and <code>autocomplete</code>.', 'Keep one label per control.'], ['Use a placeholder instead of a label.', 'Remove the focus outline.']),
      ].join('\n'),
    },
    {
      key: 'choices',
      title: 'Checkbox, radio, and switch',
      nav: 'Checkbox, radio, switch',
      description: 'Native checkboxes, radios, and switches restyled with the accent fill, with indeterminate, disabled, and invalid states.',
      lede: 'The real inputs, restyled. Keyboard and screen reader behavior come from the browser.',
      keywords: 'checkbox radio switch toggle check indeterminate choice option boolean',
      source: SRC,
      body: [
        h2('Checkbox'),
        p(`Put the input and its text inside one ${c('label')}. The checked state uses ${c('accent-fill')} with ${c('on-accent')} for the mark, so it passes contrast in every brand, including brands with dark ink on the accent.`),
        demo(`
<label class="ha-check"><input class="ha-check__input" type="checkbox" checked> Email me product updates</label>
<label class="ha-check"><input class="ha-check__input" type="checkbox"> Share anonymous usage data</label>
<label class="ha-check"><input class="ha-check__input" type="checkbox" id="ck-ind"> Select all (indeterminate)</label>
<label class="ha-check"><input class="ha-check__input" type="checkbox" disabled> Disabled option</label>
<label class="ha-check"><input class="ha-check__input" type="checkbox" checked disabled> Disabled and checked</label>`, { stage: 'doc-demo__stage--col', note: 'The third box is indeterminate. Set <code class="ha-inline-code">input.indeterminate = true</code> from script; there is no HTML attribute for it.' }),
        h2('Radio'),
        p('Radios in one group share a name. Wrap the group in a fieldset with a legend.'),
        demo(`
<fieldset class="ha-fieldset">
  <legend>Billing cycle</legend>
  <label class="ha-check"><input class="ha-check__input" type="radio" name="cycle" checked> Monthly</label>
  <label class="ha-check"><input class="ha-check__input" type="radio" name="cycle"> Yearly, save 20 percent</label>
  <label class="ha-check"><input class="ha-check__input" type="radio" name="cycle" disabled> Lifetime (sold out)</label>
</fieldset>`, { stage: 'doc-demo__stage--col' }),
        h2('Switch'),
        p(`A checkbox with ${c('role="switch"')}. Use it for settings that apply immediately. Use a checkbox when the choice waits for a submit button.`),
        demo(`
<label class="ha-switch"><input class="ha-switch__input" type="checkbox" role="switch" checked> Dark mode</label>
<label class="ha-switch"><input class="ha-switch__input" type="checkbox" role="switch"> Auto-save drafts</label>
<label class="ha-switch"><input class="ha-switch__input" type="checkbox" role="switch" disabled> Beta features</label>`, { stage: 'doc-demo__stage--col' }),
        cls([
          ['ha-check, ha-check__input', 'Checkbox and radio. The input type picks the shape.'],
          ['ha-switch, ha-switch__input', 'Switch. Add role="switch" to the input.'],
          ['ha-fieldset', 'A group with a legend and consistent spacing.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'The box is 22px and the label is part of the click target, so the hit area is at least 44px wide on phones when the text is long enough. Add padding to short labels.',
          'The unchecked outline uses <code class="ha-inline-code">faint</code>, which is at least 3:1 against the canvas as a UI component.',
          'Focus shows the standard ring. Space toggles a checkbox or switch, arrow keys move inside a radio group.',
          'A switch announces on and off. A checkbox announces checked and not checked.',
        ]),
        doDont(['Write labels that make sense alone: "Email me product updates".', 'Use a fieldset and legend for related choices.'], ['Use a switch for something that needs a submit.', 'Hide the label and rely on the surrounding layout.']),
      ].join('\n'),
    },
    {
      key: 'field-form',
      title: 'Field and form layout',
      nav: 'Field and form layout',
      description: 'The field pattern with label, help text, and error message, plus a complete form layout with rows, fieldsets, and mobile-aware actions.',
      lede: 'Label, control, help, and error in one stack, and a form that reads well on a phone.',
      keywords: 'form field label help error validation layout row fieldset actions',
      source: SRC,
      body: [
        h2('Field'),
        p(`A field is a label, a control, optional help text, and an optional error. Link help and error text with ${c('aria-describedby')}. Mark the error with ${c('aria-invalid="true"')} on the control.`),
        demo(`
<div class="ha-field" style="width:min(100%,380px)">
  <label class="ha-field__label" for="fd-email">Work email <span class="ha-field__required" aria-hidden="true">*</span></label>
  <input class="ha-input" id="fd-email" type="email" required aria-describedby="fd-email-help" placeholder="you@company.com">
  <p class="ha-field__help" id="fd-email-help">We only use it to send your invoice.</p>
</div>
<div class="ha-field" style="width:min(100%,380px)">
  <label class="ha-field__label" for="fd-pass">Password</label>
  <input class="ha-input" id="fd-pass" type="password" value="abc" aria-invalid="true" aria-describedby="fd-pass-err">
  <p class="ha-field__error" id="fd-pass-err">${icons.xCircle}Use at least 8 characters.</p>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('A complete form'),
        p(`${c('ha-form')} stacks fields with 20px of space and caps the width at 520px. ${c('ha-form__row')} puts fields side by side and wraps them when there is no room. Under 480px the actions stack at full width with 44px buttons.`),
        demo(`
<form class="ha-form" onsubmit="return false" style="width:100%">
  <div class="ha-form__row">
    <div class="ha-field"><label class="ha-field__label" for="fm-first">First name</label><input class="ha-input" id="fm-first" autocomplete="given-name"></div>
    <div class="ha-field"><label class="ha-field__label" for="fm-last">Last name</label><input class="ha-input" id="fm-last" autocomplete="family-name"></div>
  </div>
  <div class="ha-field">
    <label class="ha-field__label" for="fm-role">Role</label>
    <select class="ha-select" id="fm-role"><option>Designer</option><option>Engineer</option><option>Product</option></select>
  </div>
  <div class="ha-field">
    <label class="ha-field__label" for="fm-note">What are you building?</label>
    <textarea class="ha-textarea" id="fm-note" rows="3"></textarea>
    <p class="ha-field__help">Optional. A sentence or two is plenty.</p>
  </div>
  <fieldset class="ha-fieldset">
    <legend>Notifications</legend>
    <label class="ha-switch"><input class="ha-switch__input" type="checkbox" role="switch" checked> Product news</label>
    <label class="ha-switch"><input class="ha-switch__input" type="checkbox" role="switch"> Weekly digest</label>
  </fieldset>
  <label class="ha-check"><input class="ha-check__input" type="checkbox"> I agree to the terms of service</label>
  <div class="ha-form__actions">
    <button class="ha-button ha-button--primary" type="submit">Create account</button>
    <button class="ha-button ha-button--ghost" type="button">Cancel</button>
  </div>
</form>`, { stage: 'doc-demo__stage--col' }),
        cls([
          ['ha-field, __label, __help, __error, __required', 'One labelled control.'],
          ['ha-form, --wide', 'A stack of fields, 520px wide unless --wide.'],
          ['ha-form__row', 'Fields side by side, wrapping.'],
          ['ha-form__actions', 'Submit and cancel buttons.'],
        ]),
        h2('Validation guidance'),
        a11yList([
          'Show the error next to the field and say how to fix it: "Use at least 8 characters", not "Invalid".',
          'Move focus to the first invalid field after a failed submit, or show a summary alert linked to the fields.',
          'Do not validate while the person is still typing. Validate on blur or on submit.',
          'Required fields are marked with text or <code class="ha-inline-code">required</code>, not only with an asterisk or color.',
        ]),
        callout('tip', `<p>Pair a failed submit with an <a href="/components/alert/">alert</a> at the top of the form and a <a href="/components/toast/">toast</a> on success.</p>`),
      ].join('\n'),
    },
  ];
}
