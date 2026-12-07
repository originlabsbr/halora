// Static site generator for the documentation site. Output: site-dist/
import { build, transform } from 'esbuild';
import { transform as lcss } from 'lightningcss';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { themeInitScript } from '../src/js/theme.js';
import { GROUPS, URLS } from '../site/nav.mjs';
import { shell, sidebar, SITE, REPO } from '../site/lib/layout.mjs';
import { esc } from '../site/lib/highlight.mjs';
import { landing } from '../site/pages/landing.mjs';
import { docPages } from '../site/pages/index.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'site-dist');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const version = pkg.version;

await readFile(join(root, 'dist/halora.css')).catch(() => {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
});

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'assets'), { recursive: true });
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
const emit = async (rel, data) => {
  const file = join(out, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, data);
};

// ---------- fonts ----------
const fontSrc = {
  inter: 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  mono: 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  jakarta: 'node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  saira: 'node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-600-normal.woff2',
};
const fonts = {};
for (const [k, p] of Object.entries(fontSrc)) {
  const buf = await readFile(join(root, p));
  const name = `${k}.${hash(buf)}.woff2`;
  await emit(`assets/${name}`, buf);
  fonts[k] = name;
}

// ---------- CSS ----------
const pieces = [
  await readFile(join(root, 'dist/halora.css'), 'utf8'),
  ...(await Promise.all(['halora', 'ocean', 'forest', 'mono'].map((b) => readFile(join(root, `dist/brands/${b}.css`), 'utf8')))),
  (await readFile(join(root, 'site/css/site.css'), 'utf8')).replace(/__FONT_(\w+)__/g, (_, k) => `/assets/${fonts[k]}`),
];
const cssMin = lcss({ filename: 'site.css', code: Buffer.from(pieces.join('\n')), minify: true }).code;
const css = `site.${hash(cssMin)}.css`;
await emit(`assets/${css}`, cssMin);

// ---------- JS ----------
const bundle = await build({
  entryPoints: [join(root, 'site/client/main.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2020',
  write: false,
  define: { __HALORA_VERSION__: JSON.stringify(version) },
  legalComments: 'none',
});
const jsCode = bundle.outputFiles[0].contents;
const js = `site.${hash(jsCode)}.js`;
await emit(`assets/${js}`, jsCode);

// Pre-paint: theme (with this site's storage key) and brand.
const initSrc = themeInitScript({ storageKey: 'halora-theme' }) + 'try{var b=localStorage.getItem("halora-brand");if(b==="ocean"||b==="forest"||b==="mono")document.documentElement.setAttribute("data-brand",b)}catch(e){}';
const initMin = (await transform(initSrc, { minify: true })).code;
const init = `init.${hash(initMin)}.js`;
await emit(`assets/${init}`, initMin);

// ---------- pages ----------
const sizes = {
  css: gzipSync(await readFile(join(root, 'dist/halora.min.css')), { level: 9 }).length,
  js: gzipSync(await readFile(join(root, 'dist/halora.iife.js')), { level: 9 }).length,
};
const ctx = { version, assets: { css, js, init, fontInter: fonts.inter }, sizes, byKey: {} };
for (const page of docPages(ctx)) ctx.byKey[page.key] = { ...page, path: URLS[page.key] };

const order = GROUPS.flatMap((g) => g.pages).filter((k) => ctx.byKey[k]);
const searchIndex = [];
const urls = ['/'];

const tocOf = (body) => [...body.matchAll(/<h([23])\b[^>]*?\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({ depth: Number(m[1]), id: m[2], text: m[3].replace(/<a class="doc-anchor"[\s\S]*?<\/a>/, '').replace(/<[^>]+>/g, '').trim() }));
const group = (key) => GROUPS.find((g) => g.pages.includes(key));

for (const key of order) {
  const page = ctx.byKey[key];
  const toc = tocOf(page.body);
  const i = order.indexOf(key);
  const prev = ctx.byKey[order[i - 1]];
  const next = ctx.byKey[order[i + 1]];
  const g = group(key);
  const pager = `<nav class="doc-pager" aria-label="Previous and next pages">${prev ? `<a class="is-prev" href="${prev.path}" rel="prev"><small>Previous</small><b>${esc(prev.nav || prev.title)}</b></a>` : '<span></span>'}${next ? `<a class="is-next" href="${next.path}" rel="next"><small>Next</small><b>${esc(next.nav || next.title)}</b></a>` : ''}</nav>`;
  const inner = `<div class="doc-shell">
${sidebar(ctx, key)}
<main id="main" class="doc-main" tabindex="-1"><article class="doc-article">
<header class="doc-hero"><p class="ha-eyebrow">${esc(g.title)}</p><h1>${esc(page.title)}</h1><p class="ha-lede">${page.lede || esc(page.description)}</p></header>
<div class="doc-content">${page.body}</div>
${pager}
<p class="doc-edit"><a href="${REPO}/edit/develop/${page.source || 'site/pages'}" rel="noopener">Edit this page on GitHub</a></p>
</article></main>
<aside class="doc-toc" aria-label="On this page">${toc.length ? `<p class="doc-toc__title">On this page</p><ul>${toc.map((t) => `<li><a href="#${t.id}" data-depth="${t.depth}">${esc(t.text)}</a></li>`).join('')}</ul>` : ''}</aside>
</div>`;
  const html = shell(ctx, { path: page.path, title: page.title, description: page.description, particles: page.particles }, inner);
  await emit(`${page.path.slice(1)}index.html`, html);
  urls.push(page.path);
  searchIndex.push({ title: page.title, group: g.title, url: page.path, description: page.description, heading: '', keywords: (page.keywords || '').toLowerCase() });
  for (const t of toc.filter((x) => x.depth === 2)) searchIndex.push({ title: page.title, group: g.title, url: `${page.path}#${t.id}`, description: '', heading: t.text, keywords: '' });
}

// landing
{
  const page = { path: '/', title: 'Halora, a design system for the web', description: 'Light, glass, and motion for the web. Tokens, components, and accessible behaviors for any stack. Framework agnostic, tiny, and WCAG AA by test.', particles: true };
  await emit('index.html', shell(ctx, page, landing(ctx), { docs: false, bodyClass: 'is-landing' }));
  searchIndex.unshift({ title: 'Home', group: 'Halora', url: '/', description: page.description, heading: '', keywords: 'design system landing preview used by' });
}

// 404
{
  const page = { path: '/404.html', title: 'Page not found', description: 'The page you asked for does not exist.' };
  const inner = `<main id="main" class="ha-container doc-404" tabindex="-1" style="padding-top:160px;min-height:70vh"><p class="ha-eyebrow">404</p><h1 class="ha-h1" style="margin-top:12px">This page does not exist</h1><p class="ha-lede" style="margin-top:16px">Check the address, or start from the introduction.</p><div class="ha-button-group" style="margin-top:28px"><a class="ha-button ha-button--primary" href="/">Go home</a><a class="ha-button ha-button--secondary" href="${URLS.introduction}">Read the docs</a></div></main>`;
  const html = shell(ctx, page, inner, { docs: false }).replace('<meta name="robots" content="index, follow, max-image-preview:large">', '<meta name="robots" content="noindex">');
  await emit('404.html', html);
}

await emit('search-index.json', JSON.stringify(searchIndex));
await emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
await emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
await emit('site.webmanifest', JSON.stringify({ name: 'Halora', short_name: 'Halora', description: 'A design system for the web: tokens, components, and accessible behaviors.', start_url: '/', display: 'standalone', background_color: '#0a0a0a', theme_color: '#0a0a0a', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }, null, 2));

// static assets from the repo
for (const f of ['apple-touch-icon.png', 'favicon-32.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon.ico', 'og.png']) await cp(join(root, 'assets/site', f), join(out, f));
await cp(join(root, 'assets/logo/favicon.svg'), join(out, 'favicon.svg'));
await cp(join(root, 'assets/logo'), join(out, 'logo'), { recursive: true });
await cp(join(root, 'site/public'), out, { recursive: true });

// ---------- versioned CDN ----------
// Frozen, byte-for-byte copies of earlier releases. Pages pin them with SRI, so they must never change.
await cp(join(root, 'cdn-archive'), join(out, 'cdn'), { recursive: true });
for (const dir of [`cdn/halora@${version}`, 'cdn/halora@latest']) {
  await cp(join(root, 'dist'), join(out, dir), { recursive: true });
  await cp(join(root, 'assets/logo'), join(out, dir, 'logo'), { recursive: true });
}
console.log(`site built: ${urls.length + 1} pages, css ${(cssMin.length / 1024).toFixed(1)} kB, js ${(jsCode.length / 1024).toFixed(1)} kB`);
