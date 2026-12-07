import { a11yList, callout, code, demo, doDont, h2, p, table } from '../lib/ui.mjs';
import { icons } from '../lib/icons.mjs';

const cls = (rows) => table(['Class', 'Purpose'], rows);
const SRC = 'site/pages/navigation.mjs';
const c = (s) => `<code class="ha-inline-code">${s}</code>`;

export function navigationPages() {
  return [
    {
      key: 'tabs',
      title: 'Tabs',
      description: 'Accessible tabs with roving tabindex and arrow-key navigation, in underline and pill styles, plus code tabs for showing the same snippet in several languages.',
      lede: 'Switch between panels without leaving the page. Keyboard navigation comes from a small behavior.',
      keywords: 'tablist tab panel roving tabindex arrow keys code tabs segmented panels',
      source: SRC,
      body: [
        h2('Underline tabs'),
        p(`Click a tab, or focus the list and use Left, Right, Home, and End. Only the selected tab is in the tab order, and ${c('Tab')} moves into the panel.`),
        demo(`
<div class="ha-tabs" style="width:100%">
  <div class="ha-tabs__list" role="tablist" aria-label="Project sections">
    <button class="ha-tab" role="tab" id="tb1-t1" aria-controls="tb1-p1" aria-selected="true">${icons.home}Overview</button>
    <button class="ha-tab" role="tab" id="tb1-t2" aria-controls="tb1-p2">${icons.chart}Analytics</button>
    <button class="ha-tab" role="tab" id="tb1-t3" aria-controls="tb1-p3">${icons.settings}Settings</button>
    <button class="ha-tab" role="tab" id="tb1-t4" aria-controls="tb1-p4" disabled>Billing</button>
  </div>
  <div class="ha-tabpanel" role="tabpanel" id="tb1-p1" aria-labelledby="tb1-t1" tabindex="0"><p>Overview: a summary of everything in this project, from open tasks to recent activity.</p></div>
  <div class="ha-tabpanel" role="tabpanel" id="tb1-p2" aria-labelledby="tb1-t2" tabindex="0" hidden><p>Analytics: visits, signups, and conversion for the last 30 days.</p></div>
  <div class="ha-tabpanel" role="tabpanel" id="tb1-p3" aria-labelledby="tb1-t3" tabindex="0" hidden><p>Settings: name, members, and danger zone.</p></div>
  <div class="ha-tabpanel" role="tabpanel" id="tb1-p4" aria-labelledby="tb1-t4" tabindex="0" hidden><p>Billing is not available on your plan.</p></div>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Pill tabs'),
        demo(`
<div class="ha-tabs ha-tabs--pill">
  <div class="ha-tabs__list" role="tablist" aria-label="Billing period">
    <button class="ha-tab" role="tab" id="tb2-t1" aria-controls="tb2-p1" aria-selected="true">Monthly</button>
    <button class="ha-tab" role="tab" id="tb2-t2" aria-controls="tb2-p2">Yearly</button>
  </div>
  <div class="ha-tabpanel" role="tabpanel" id="tb2-p1" aria-labelledby="tb2-t1" tabindex="0"><p>$12 per seat, billed monthly.</p></div>
  <div class="ha-tabpanel" role="tabpanel" id="tb2-p2" aria-labelledby="tb2-t2" tabindex="0" hidden><p>$10 per seat, billed yearly. Save 20 percent.</p></div>
</div>`, { stage: 'doc-demo__stage--col' }),
        h2('Manual activation'),
        p(`Add ${c('data-manual')} to the ${c('ha-tabs')} element when showing a panel is expensive. Arrow keys then move focus only, and Enter or Space selects.`),
        h2('Code tabs'),
        p('The same component holds code blocks. The tab list takes the place of the code bar.'),
        demo(`
<div class="ha-code-tabs ha-tabs" style="width:100%">
  <div class="ha-tabs__list" role="tablist" aria-label="Install with">
    <button class="ha-tab" role="tab" id="ct-t1" aria-controls="ct-p1" aria-selected="true">npm</button>
    <button class="ha-tab" role="tab" id="ct-t2" aria-controls="ct-p2">pnpm</button>
    <button class="ha-tab" role="tab" id="ct-t3" aria-controls="ct-p3">yarn</button>
  </div>
  <div class="ha-tabpanel" role="tabpanel" id="ct-p1" aria-labelledby="ct-t1"><pre class="ha-code" tabindex="0"><code>npm install @originlabsbr/halora</code></pre></div>
  <div class="ha-tabpanel" role="tabpanel" id="ct-p2" aria-labelledby="ct-t2" hidden><pre class="ha-code" tabindex="0"><code>pnpm add @originlabsbr/halora</code></pre></div>
  <div class="ha-tabpanel" role="tabpanel" id="ct-p3" aria-labelledby="ct-t3" hidden><pre class="ha-code" tabindex="0"><code>yarn add @originlabsbr/halora</code></pre></div>
</div>`, { stage: 'doc-demo__stage--col' }),
        code('js', `
import { initTabs } from '@originlabsbr/halora/tabs';

initTabs();                 // every .ha-tabs
initTabs({ hash: true });   // #panel-id selects its tab on load`),
        cls([
          ['ha-tabs, --pill', 'Root and the pill style.'],
          ['ha-tabs__list', 'The tablist. Scrolls sideways when tabs do not fit.'],
          ['ha-tab', 'A tab button. aria-selected marks the active one.'],
          ['ha-tabpanel', 'A panel.'],
          ['ha-code-tabs', 'Tabs that hold code blocks.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'Markup follows the WAI-ARIA tabs pattern: <code class="ha-inline-code">tablist</code>, <code class="ha-inline-code">tab</code>, <code class="ha-inline-code">tabpanel</code>, with <code class="ha-inline-code">aria-controls</code> and <code class="ha-inline-code">aria-labelledby</code>.',
          'The behavior sets roving tabindex: the selected tab is 0 and the others are -1.',
          'Tabs are 44px tall. The active tab has a 3px underline and a heavier weight, so color is not the only cue.',
          'Disabled tabs are skipped by the arrow keys.',
        ]),
        doDont(['Keep labels short, one or two words.', 'Use tabs for peer views of the same content.'], ['Use tabs for steps in a process.', 'Nest tabs inside tabs.']),
      ].join('\n'),
    },
    {
      key: 'breadcrumb-pagination',
      title: 'Breadcrumb and pagination',
      nav: 'Breadcrumb and pagination',
      description: 'A breadcrumb trail that wraps on phones and a pagination control with previous, next, current page, and ellipsis.',
      lede: 'Tell people where they are and let them move through long lists.',
      keywords: 'breadcrumb trail path pagination pager page next previous',
      source: SRC,
      body: [
        h2('Breadcrumb'),
        demo(`
<nav class="ha-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="#">Home</a></li>
    <li><a href="#">Projects</a></li>
    <li><a href="#">Website redesign</a></li>
    <li><a href="#" aria-current="page">Settings</a></li>
  </ol>
</nav>`, { note: 'On narrow screens the trail wraps onto a second line instead of overflowing.' }),
        h2('Pagination'),
        demo(`
<nav aria-label="Pagination">
  <ul class="ha-pagination">
    <li><a class="ha-page-link" href="#" aria-label="Previous page" aria-disabled="true">${icons.chevronLeft}</a></li>
    <li><a class="ha-page-link" href="#" aria-current="page" aria-label="Page 1, current page">1</a></li>
    <li><a class="ha-page-link" href="#" aria-label="Page 2">2</a></li>
    <li><a class="ha-page-link" href="#" aria-label="Page 3">3</a></li>
    <li><span class="ha-page-gap" aria-hidden="true">...</span></li>
    <li><a class="ha-page-link" href="#" aria-label="Page 12">12</a></li>
    <li><a class="ha-page-link" href="#" aria-label="Next page">${icons.chevronRight}</a></li>
  </ul>
</nav>`, { note: 'The current page is filled. The previous link is disabled on page 1.' }),
        h2('Previous and next with labels'),
        demo(`
<nav aria-label="Pagination, compact">
  <ul class="ha-pagination">
    <li><a class="ha-page-link" href="#">${icons.chevronLeft}Previous</a></li>
    <li><span class="ha-small">Page 4 of 12</span></li>
    <li><a class="ha-page-link" href="#">Next${icons.chevronRight}</a></li>
  </ul>
</nav>`),
        cls([
          ['ha-breadcrumb', 'A nav with an ordered list. aria-current="page" marks the last item.'],
          ['ha-pagination, ha-page-link, ha-page-gap', 'The list, a page link, and the ellipsis.'],
        ]),
        h2('Accessibility'),
        a11yList(['Wrap both in a <code class="ha-inline-code">nav</code> with a distinct <code class="ha-inline-code">aria-label</code>.', 'Page links are 44px square. Icon-only links have an <code class="ha-inline-code">aria-label</code>.', 'The separator is drawn by CSS and is not read out.', 'Mark the current page with <code class="ha-inline-code">aria-current="page"</code>.']),
      ].join('\n'),
    },
    {
      key: 'segmented',
      title: 'Segmented control',
      description: 'A pill of mutually exclusive options built from buttons or radio inputs, in mono and sans variants, sizes, and a full-width option.',
      lede: 'The language switch, generalized: pick one option from a short list.',
      keywords: 'segmented control switch language brand toggle group radio pill options',
      source: SRC,
      body: [
        h2('Buttons'),
        p(`Use buttons with ${c('aria-pressed')} when the choice applies immediately and your script updates the state.`),
        demo(`
<div class="ha-segmented" role="group" aria-label="Language">
  <button type="button" class="ha-segmented__item" aria-pressed="true" lang="en">EN</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false" lang="pt-BR">PT</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false" lang="es">ES</button>
</div>
<div class="ha-segmented ha-segmented--sans" role="group" aria-label="View">
  <button type="button" class="ha-segmented__item" aria-pressed="false">List</button>
  <button type="button" class="ha-segmented__item" aria-pressed="true">Board</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false">Calendar</button>
</div>`, { note: 'The first uses the mono face for short codes. The second uses the sans face for words. The filled item is the selected one.' }),
        h2('Radio inputs'),
        p('For a form, use real radio inputs inside the items. The checked item is styled with <code class="ha-inline-code">:has(input:checked)</code>, and the browser handles arrow keys and form submission.'),
        demo(`
<fieldset class="ha-fieldset" style="width:min(100%,420px)">
  <legend>Density</legend>
  <div class="ha-segmented ha-segmented--sans ha-segmented--block">
    <label class="ha-segmented__item"><input type="radio" name="density" value="compact"> Compact</label>
    <label class="ha-segmented__item"><input type="radio" name="density" value="cozy" checked> Cozy</label>
    <label class="ha-segmented__item"><input type="radio" name="density" value="roomy"> Roomy</label>
  </div>
</fieldset>`, { stage: 'doc-demo__stage--col' }),
        h2('Small'),
        demo(`
<div class="ha-segmented ha-segmented--sans ha-segmented--sm" role="group" aria-label="Range">
  <button type="button" class="ha-segmented__item" aria-pressed="false">7d</button>
  <button type="button" class="ha-segmented__item" aria-pressed="true">30d</button>
  <button type="button" class="ha-segmented__item" aria-pressed="false">90d</button>
</div>`),
        cls([
          ['ha-segmented, --sans, --sm, --block', 'The group. Mono by default.'],
          ['ha-segmented__item', 'An option. aria-pressed, aria-current, .is-active, or a checked radio inside marks it.'],
        ]),
        h2('Accessibility'),
        a11yList(['Group the items with <code class="ha-inline-code">role="group"</code> and a label, or a fieldset with a legend for radios.', 'Items are 40px tall and 44px under 640px. The selected item has a fill and a heavier weight.', 'Use <code class="ha-inline-code">lang</code> on language items so screen readers pronounce them correctly.']),
        callout('tip', '<p>For switching panels of content, use <a href="/components/tabs/">tabs</a> instead. A segmented control changes a setting or a view of the same data.</p>'),
      ].join('\n'),
    },
    {
      key: 'sidebar-nav',
      title: 'Sidebar navigation',
      nav: 'Sidebar nav',
      description: 'A vertical navigation list with icons, group titles, a current-page marker, and a nested level.',
      lede: 'A quiet vertical menu for app shells and documentation.',
      keywords: 'sidebar side nav vertical menu app shell docs navigation list',
      source: SRC,
      body: [
        h2('Example'),
        demo(`
<nav class="ha-sidenav" aria-label="Workspace" style="width:min(100%,260px)">
  <div>
    <h3 class="ha-sidenav__title">Workspace</h3>
    <ul role="list">
      <li><a href="#" aria-current="page">${icons.home}Overview</a></li>
      <li><a href="#">${icons.folder}Projects</a>
        <ul role="list">
          <li><a href="#">Website redesign</a></li>
          <li><a href="#">Mobile app</a></li>
        </ul>
      </li>
      <li><a href="#">${icons.chart}Reports</a></li>
    </ul>
  </div>
  <div>
    <h3 class="ha-sidenav__title">Account</h3>
    <ul role="list">
      <li><a href="#">${icons.user}Profile</a></li>
      <li><a href="#">${icons.settings}Settings</a></li>
    </ul>
  </div>
</nav>`),
        cls([['ha-sidenav, __title', 'The nav and its group titles.'], ['a[aria-current="page"]', 'The current page: tinted background and a leading bar.']]),
        h2('Accessibility'),
        a11yList(['Use a <code class="ha-inline-code">nav</code> with an <code class="ha-inline-code">aria-label</code> and lists inside it. Mark the current page with <code class="ha-inline-code">aria-current="page"</code>.', 'Links are 40px tall. The current page also gets heavier text and a bar, not only a tint.', 'On phones, put the sidebar in a drawer or a dialog. The documentation site does exactly that.']),
      ].join('\n'),
    },
    {
      key: 'dropdown',
      title: 'Dropdown menu',
      description: 'A menu button with arrow-key navigation, type-ahead, Escape, and outside click, with icons, separators, labels, and a destructive item.',
      lede: 'A list of actions behind one button. The behavior does the keyboard work.',
      keywords: 'menu popover actions overflow context menuitem keyboard typeahead',
      source: SRC,
      body: [
        h2('Example'),
        p('Open the menu with a click, or press Enter, Space, or the Down arrow on the button. Use the arrow keys, Home, End, or type a letter. Escape closes it and returns focus to the button.'),
        demo(`
<div class="ha-dropdown">
  <button class="ha-button ha-button--secondary" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="dd-menu">Account${icons.down}</button>
  <div class="ha-menu" id="dd-menu" role="menu" aria-label="Account" hidden>
    <div class="ha-menu__label" role="presentation">Signed in as ada@example.com</div>
    <button class="ha-menu__item" role="menuitem" type="button">${icons.user}Profile</button>
    <button class="ha-menu__item" role="menuitem" type="button">${icons.settings}Settings</button>
    <button class="ha-menu__item" role="menuitem" type="button" aria-disabled="true">${icons.download}Export (soon)</button>
    <div class="ha-menu__separator" role="separator"></div>
    <button class="ha-menu__item ha-menu__item--danger" role="menuitem" type="button">${icons.logout}Sign out</button>
  </div>
</div>
<div class="ha-dropdown">
  <button class="ha-icon-button" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="dd-menu2" aria-label="More actions">${icons.menu}</button>
  <div class="ha-menu ha-menu--end" id="dd-menu2" role="menu" aria-label="More actions" hidden>
    <button class="ha-menu__item" role="menuitem" type="button">${icons.edit}Rename</button>
    <button class="ha-menu__item" role="menuitem" type="button">${icons.copy}Duplicate</button>
    <button class="ha-menu__item ha-menu__item--danger" role="menuitem" type="button">${icons.trash}Delete</button>
  </div>
</div>`, { stage: 'doc-demo__stage--tall', note: 'The second menu is aligned to the right edge with <code class="ha-inline-code">ha-menu--end</code>.' }),
        code('js', `
import { initMenus } from '@originlabsbr/halora/menu';

initMenus(); // every .ha-dropdown`),
        cls([
          ['ha-dropdown', 'Positioned wrapper for the trigger and the menu.'],
          ['ha-menu, --end', 'The popup. --end aligns it to the right edge.'],
          ['ha-menu__item, --danger', 'An item. Use a button for actions and a link for navigation.'],
          ['ha-menu__separator, __label', 'A divider and a group label.'],
        ]),
        h2('Accessibility'),
        a11yList([
          'The trigger has <code class="ha-inline-code">aria-haspopup="menu"</code> and <code class="ha-inline-code">aria-expanded</code>, kept in sync by the behavior.',
          'Items are <code class="ha-inline-code">role="menuitem"</code> (or <code class="ha-inline-code">menuitemradio</code> and <code class="ha-inline-code">menuitemcheckbox</code>). Only one item is focusable at a time.',
          'Disabled items stay visible and are skipped by the keyboard.',
          'Tab closes the menu and continues in the page. Items are 40px tall.',
        ]),
        callout('note', '<p>This is a menu of actions. For site navigation, use a plain list of links in a <code class="ha-inline-code">nav</code>, which does not need menu roles.</p>'),
      ].join('\n'),
    },
  ];
}
