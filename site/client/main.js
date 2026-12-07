import * as Halora from '../../src/js/index.js';
import { contrast, over, parseColor } from '../../tokens/color.mjs';

const THEME_KEY = 'halora-theme';
const BRAND_KEY = 'halora-brand';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const announce = (text) => {
  const el = $('[data-announce]');
  if (!el) return;
  el.textContent = '';
  setTimeout(() => (el.textContent = text), 30);
};

// ---- Halora behaviors (the docs site uses the package from source) ----
Halora.theme.initTheme({ storageKey: THEME_KEY });
Halora.header.initHeader({ selector: '[data-ha-header]' });
// the header page demo: a frame that scrolls instead of the window
if ($('#hdr-scroller')) Halora.header.initHeader({ scroller: '#hdr-scroller' });
Halora.motion.initMotionSwitch();
Halora.reveal.startReveal();
Halora.dialog.initDialogs({});
Halora.tabs.initTabs({});
Halora.menu.initMenus({});
Halora.tooltip.initTooltips({});
if ($('.ha-particles')) window.__haloraParticlesStop = Halora.particles.startParticles({ parallax: document.body.classList.contains('is-landing') });

// ---- demo helpers ----
// Placeholder links inside demos do nothing, so a click never jumps the page to the top.
document.addEventListener('click', (e) => {
  const a = e.target.closest('.doc-demo__stage a[href="#"]');
  if (a) e.preventDefault();
});
const ind = $('#ck-ind');
if (ind) ind.indeterminate = true;
document.addEventListener('click', (e) => {
  const dismiss = e.target.closest('[data-demo-dismiss]');
  if (dismiss) document.getElementById(dismiss.dataset.demoDismiss)?.remove();
  const t = e.target.closest('[data-demo-toast]');
  if (t) {
    const tone = t.dataset.demoToast;
    const copy = { info: ['New version available', 'Reload to get version 2.4.'], success: ['Project saved', 'Your changes are live.'], warning: ['Storage almost full', 'You have used 92 percent of your plan.'], danger: ['Could not save', 'Check your connection and try again.'], sticky: ['Upload paused', 'This toast stays until you close it.'] }[tone];
    Halora.toast.toast({ title: copy[0], text: copy[1], tone: tone === 'sticky' ? 'warning' : tone, duration: tone === 'sticky' ? 0 : 5000 });
  }
  const replay = e.target.closest('[data-reveal-replay]');
  if (replay) {
    const cards = $$('[data-reveal-demo] .ha-reveal');
    cards.forEach((c) => c.classList.remove('is-visible', 'is-instant'));
    void document.body.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => cards.forEach((c) => c.classList.add('is-visible'))));
  }
});
let stopParticles = null;
const particlesToggle = $('[data-particles-parallax]');
if (particlesToggle) {
  stopParticles = () => {};
  particlesToggle.addEventListener('change', () => {
    announce(`Pointer parallax ${particlesToggle.checked ? 'on' : 'off'}`);
    window.__haloraParticlesStop?.();
    window.__haloraParticlesStop = Halora.particles.startParticles({ parallax: particlesToggle.checked });
  });
}

// ---- global brand switch ----
const BRAND_NAMES = { halora: 'Halora', ocean: 'Ocean', forest: 'Forest', mono: 'Mono' };
const setBrand = (brand, persist = true) => {
  if (!BRAND_NAMES[brand]) brand = 'halora';
  if (brand === 'halora') root.removeAttribute('data-brand');
  else root.setAttribute('data-brand', brand);
  $$('[data-brand-choice]').forEach((b) => {
    const on = String(b.dataset.brandChoice === brand);
    if (b.getAttribute('role') === 'menuitemradio') b.setAttribute('aria-checked', on);
    else b.setAttribute('aria-pressed', on);
  });
  $$('[data-brand-label]').forEach((l) => (l.textContent = BRAND_NAMES[brand]));
  if (persist) {
    try { localStorage.setItem(BRAND_KEY, brand); } catch { /* ignore */ }
  }
  updateContrast();
};
const currentBrand = () => root.getAttribute('data-brand') || 'halora';
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-brand-choice]');
  if (b) {
    setBrand(b.dataset.brandChoice);
    announce(`Brand set to ${b.textContent.trim()}`);
  }
});
setBrand(currentBrand(), false);

// ---- copy buttons ----
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const text = btn.dataset.copyText || btn.closest('.doc-code, .lp-install')?.querySelector('code')?.innerText || '';
  try {
    await navigator.clipboard.writeText(text.replace(/^\$ /, ''));
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  btn.dataset.copied = 'true';
  announce('Copied to clipboard');
  setTimeout(() => delete btn.dataset.copied, 1800);
});

// ---- drawer ----
const sidebar = $('#doc-sidebar');
const scrim = $('.doc-scrim');
const openers = $$('[data-drawer-open]');
const isDrawer = () => matchMedia('(max-width: 1023px)').matches;
let lastFocus = null;
const setDrawer = (open) => {
  if (!sidebar || !isDrawer()) return;
  sidebar.dataset.open = String(open);
  if (scrim) scrim.hidden = !open;
  openers.forEach((o) => o.setAttribute('aria-expanded', String(open)));
  if (open) {
    lastFocus = document.activeElement;
    sidebar.removeAttribute('inert');
    $('[aria-current="page"], a', sidebar)?.focus({ preventScroll: true });
  } else {
    if (isDrawer()) sidebar.setAttribute('inert', '');
    lastFocus?.focus?.();
  }
};
if (sidebar) {
  if (isDrawer()) sidebar.setAttribute('inert', '');
  matchMedia('(max-width: 1023px)').addEventListener('change', () => {
    sidebar.removeAttribute('data-open');
    if (scrim) scrim.hidden = true;
    if (isDrawer()) sidebar.setAttribute('inert', ''); else sidebar.removeAttribute('inert');
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-drawer-open]')) setDrawer(true);
    else if (e.target.closest('[data-drawer-close]')) setDrawer(false);
    else if (isDrawer() && sidebar.dataset.open === 'true' && e.target.closest('#doc-sidebar a')) setDrawer(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.dataset.open === 'true') setDrawer(false);
    // keep focus inside the open drawer
    if (e.key === 'Tab' && sidebar.dataset.open === 'true') {
      const f = $$('a, button', sidebar).filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });
}

// ---- table of contents highlight ----
const tocLinks = $$('.doc-toc a');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map(tocLinks.map((a) => [a.hash.slice(1), a]));
  const heads = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const set = (id) => tocLinks.forEach((a) => (a.hash.slice(1) === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const io = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (visible) set(visible.target.id);
  }, { rootMargin: '-96px 0px -70% 0px', threshold: 0 });
  heads.forEach((h) => io.observe(h));
}

// ---- search ----
const searchDialog = $('#search');
let index = null;
let results = [];
let active = -1;
const input = $('#search-input');
const list = $('#search-results');
const status = $('[data-search-status]');
const load = async () => {
  if (index) return index;
  try { index = await (await fetch('/search-index.json')).json(); } catch { index = []; }
  return index;
};
const score = (entry, terms) => {
  let s = 0;
  const title = entry.title.toLowerCase();
  for (const t of terms) {
    if (title === t) s += 12;
    else if (title.startsWith(t)) s += 8;
    else if (title.includes(t)) s += 5;
    if (entry.group.toLowerCase().includes(t)) s += 1;
    if (entry.description.toLowerCase().includes(t)) s += 1.5;
    if (entry.heading && entry.heading.toLowerCase().includes(t)) s += 4;
    else if (!entry.heading && false) s += 0;
    if (entry.keywords && entry.keywords.includes(t)) s += 2;
    if (!(title.includes(t) || (entry.heading || '').toLowerCase().includes(t) || entry.description.toLowerCase().includes(t) || entry.group.toLowerCase().includes(t) || (entry.keywords || '').includes(t))) return 0;
  }
  return s;
};
const render = () => {
  list.innerHTML = '';
  results.forEach((r, i) => {
    const li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.id = `sr-${i}`;
    li.setAttribute('aria-selected', String(i === active));
    const a = document.createElement('a');
    a.href = r.url;
    const b = document.createElement('b');
    b.textContent = r.heading ? `${r.title}: ${r.heading}` : r.title;
    const s = document.createElement('span');
    s.textContent = r.group;
    a.append(b, s);
    li.append(a);
    list.append(li);
  });
  input.setAttribute('aria-activedescendant', active >= 0 ? `sr-${active}` : '');
  status.textContent = input.value.trim() ? (results.length ? `${results.length} results` : 'No results') : 'Type to search.';
};
const run = async () => {
  const q = input.value.trim().toLowerCase();
  const data = await load();
  if (!q) { results = []; active = -1; render(); return; }
  const terms = q.split(/\s+/);
  results = data.map((e) => ({ ...e, s: score(e, terms) })).filter((e) => e.s > 0).sort((a, b) => b.s - a.s).slice(0, 12);
  active = results.length ? 0 : -1;
  render();
};
const openSearch = () => {
  if (!searchDialog) return;
  Halora.dialog.openDialog(searchDialog);
  input.value = '';
  results = [];
  active = -1;
  render();
  input.focus();
  load();
};
document.addEventListener('click', (e) => { if (e.target.closest('[data-search-open]')) openSearch(); });
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey)) {
    e.preventDefault();
    openSearch();
  }
});
if (input) {
  input.addEventListener('input', run);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!results.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
      render();
      $(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      location.href = results[active].url;
    }
  });
}

// ---- landing preview: scoped brand and theme ----
const preview = $('[data-preview]');
if (preview) {
  $$('[data-preview-brand]').forEach((b) => b.addEventListener('click', () => {
    preview.dataset.brand = b.dataset.previewBrand;
    $$('[data-preview-brand]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    announce(`Preview brand ${b.textContent.trim()}`);
  }));
  $$('[data-preview-theme]').forEach((b) => b.addEventListener('click', () => {
    preview.dataset.theme = b.dataset.previewTheme;
    $$('[data-preview-theme]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    announce(`Preview theme ${b.textContent.trim()}`);
  }));
}

// ---- live contrast ratios on the tokens page ----
function updateContrast() {
  $$('[data-tk-scope]').forEach((scope) => {
    const style = getComputedStyle(scope);
    const get = (n) => style.getPropertyValue(`--ha-${n}`).trim();
    let canvas;
    try { canvas = parseColor(get('canvas')); } catch { return; }
    $$('[data-fg]', scope).forEach((el) => {
      try {
        const bg = over(parseColor(get(el.dataset.bg)), canvas);
        const fg = parseColor(get(el.dataset.fg));
        const ratio = contrast(fg, bg);
        const need = Number(el.dataset.min || 4.5);
        el.textContent = `${ratio.toFixed(2)}:1`;
        el.dataset.pass = String(ratio >= need);
        el.title = `${el.dataset.fg} on ${el.dataset.bg}. ${ratio >= need ? 'Passes' : 'Fails'} ${need}:1`;
      } catch { /* unparsable value */ }
    });
  });
}
updateContrast();
document.addEventListener('ha:themechange', updateContrast);
