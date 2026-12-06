// Generates the logo set, favicons, manifest icons and the og image into assets/. Output is committed.
// Needs: opentype.js, @fontsource/inter, playwright-core and a Chromium (CHROMIUM_PATH or /usr/bin/chromium).
import opentype from 'opentype.js';
import { chromium } from 'playwright-core';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets/logo');
await mkdir(out, { recursive: true });
await mkdir(join(root, 'assets/site'), { recursive: true });

// ---- the mark: a halo ring with a gap and the light that sits in it ----
const defs = `<defs>
    <linearGradient id="ha-ring" x1="14" y1="12" x2="52" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb27a"/><stop offset="1" stop-color="#ff4d00"/></linearGradient>
    <radialGradient id="ha-aura" cx="32" cy="32" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff4d00" stop-opacity=".34"/><stop offset=".7" stop-color="#ff4d00" stop-opacity=".08"/><stop offset="1" stop-color="#ff4d00" stop-opacity="0"/></radialGradient>
    <radialGradient id="ha-spark" cx="43.3" cy="43.3" r="9" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3e6" stop-opacity=".95"/><stop offset=".45" stop-color="#ff8c42" stop-opacity=".45"/><stop offset="1" stop-color="#ff4d00" stop-opacity="0"/></radialGradient>
  </defs>`;
const markBody = `<circle cx="32" cy="32" r="30" fill="url(#ha-aura)"/>
  <circle cx="32" cy="32" r="16" fill="none" stroke="url(#ha-ring)" stroke-width="6" stroke-linecap="round" stroke-dasharray="82 18.5" transform="rotate(78 32 32)"/>
  <circle cx="43.3" cy="43.3" r="9" fill="url(#ha-spark)"/>
  <circle cx="43.3" cy="43.3" r="3.6" fill="#fff3e6"/>`;
const svg = (viewBox, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none"${extra}>\n  ${body}\n</svg>\n`;
const mark = svg('0 0 64 64', `${defs}\n  ${markBody}`, ' role="img" aria-label="Halora"');
const tile = (bg = '#0a0a0a', r = 15) => svg('0 0 64 64', `${defs}\n  <rect width="64" height="64" rx="${r}" fill="${bg}"/>\n  ${markBody}`, ' role="img" aria-label="Halora"');
await writeFile(join(out, 'halora-mark.svg'), mark);
await writeFile(join(out, 'halora-mark-tile.svg'), tile());
// favicon: no aura (reads better at 16px), slightly bigger ring
await writeFile(
  join(out, 'favicon.svg'),
  svg(
    '0 0 64 64',
    `${defs}\n  <rect width="64" height="64" rx="15" fill="#0a0a0a"/>\n  <circle cx="32" cy="32" r="30" fill="url(#ha-aura)"/>\n  <circle cx="32" cy="32" r="17" fill="none" stroke="url(#ha-ring)" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="84 22.8" transform="rotate(78 32 32)"/>\n  <circle cx="44" cy="44" r="4.4" fill="#fff3e6"/>`,
    ' role="img" aria-label="Halora"',
  ),
);

// ---- the wordmark: Inter Medium converted to outlines ----
const fontBuf = await readFile(join(root, 'node_modules/@fontsource/inter/files/inter-latin-500-normal.woff'));
const font = opentype.parse(fontBuf.buffer.slice(fontBuf.byteOffset, fontBuf.byteOffset + fontBuf.byteLength));
const size = 44;
const text = 'Halora';
const tracking = -0.035 * size;
let x = 0;
const paths = [];
let prev = null;
for (const ch of text) {
  const glyph = font.charToGlyph(ch);
  if (prev) x += font.getKerningValue(prev, glyph) * (size / font.unitsPerEm);
  paths.push(glyph.getPath(x, 0, size).toPathData(2));
  x += glyph.advanceWidth * (size / font.unitsPerEm) + tracking;
  prev = glyph;
}
const width = Math.ceil(x - tracking);
const asc = Math.round(size * 0.74);
const desc = 2;
const wordPath = paths.join(' ');
await writeFile(
  join(out, 'halora-wordmark.svg'),
  svg(`0 ${-asc} ${width} ${asc + desc}`, `<path fill="currentColor" d="${wordPath}"/>`, ` role="img" aria-label="Halora" width="${width}" height="${asc + desc}"`),
);
const lockup = (textFill) => {
  const gap = 10;
  const h = 64;
  const scale = 0.62; // wordmark height relative to mark
  const wm = `<g transform="translate(${64 + gap} ${h / 2 + (asc * scale) / 2 - 1}) scale(${scale})"><path fill="${textFill}" d="${wordPath}"/></g>`;
  const w = 64 + gap + Math.round(width * scale);
  return svg(`0 0 ${w} ${h}`, `${defs}\n  ${markBody}\n  ${wm}`, ` role="img" aria-label="Halora" width="${w}" height="${h}"`);
};
await writeFile(join(out, 'halora-logo-light.svg'), lockup('#0c0a09')); // for light backgrounds
await writeFile(join(out, 'halora-logo-dark.svg'), lockup('#fafafa')); // for dark backgrounds

// ---- raster assets through Chromium ----
const fontUrl = pathToFileURL(join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).href;
const monoUrl = pathToFileURL(join(root, 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')).href;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args: ['--no-sandbox'] });
const shoot = async (html, w, h, file, { transparent = false } = {}) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const tmp = join(root, '.tmp');
  await mkdir(tmp, { recursive: true });
  const f = join(tmp, 'asset.html');
  await writeFile(f, html);
  await page.goto(pathToFileURL(f).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: file, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
};
const inline = (s) => s.replace(/<\?xml[^>]*>/, '').trim();
const tileHtml = (size, { maskable = false } = {}) => {
  const pad = maskable ? 0 : 0;
  const markScale = maskable ? 0.64 : 1;
  const body = maskable
    ? `<div style="width:${size}px;height:${size}px;background:#0a0a0a;display:grid;place-items:center"><div style="width:${size * markScale}px;height:${size * markScale}px">${inline(mark).replace('<svg ', '<svg width="100%" height="100%" ')}</div></div>`
    : `<div style="width:${size}px;height:${size}px">${inline(tile()).replace('<svg ', '<svg width="100%" height="100%" ')}</div>`;
  return `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;padding:${pad}px;background:transparent}</style>${body}`;
};
const faviconHtml = (size) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}</style><div style="width:${size}px;height:${size}px">${inline(await_favicon).replace('<svg ', '<svg width="100%" height="100%" ')}</div>`;
const await_favicon = await readFile(join(out, 'favicon.svg'), 'utf8');
const pngs = {};
for (const s of [16, 32, 48]) {
  const file = join(root, `.tmp/fav-${s}.png`);
  await shoot(faviconHtml(s), s, s, file, { transparent: true });
  pngs[s] = await readFile(file);
}
await shoot(tileHtml(180), 180, 180, join(root, 'assets/site/apple-touch-icon.png'));
await shoot(tileHtml(192), 192, 192, join(root, 'assets/site/icon-192.png'));
await shoot(tileHtml(512), 512, 512, join(root, 'assets/site/icon-512.png'));
await shoot(tileHtml(512, { maskable: true }), 512, 512, join(root, 'assets/site/icon-maskable-512.png'));
await writeFile(join(root, 'assets/site/favicon-32.png'), pngs[32]);

// ICO with PNG entries
const entries = [16, 32, 48].map((s) => ({ s, data: pngs[s] }));
const head = Buffer.alloc(6);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(entries.length, 4);
let offset = 6 + entries.length * 16;
const dir = entries.map(({ s, data }) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(data.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += data.length;
  return e;
});
await writeFile(join(root, 'assets/site/favicon.ico'), Buffer.concat([head, ...dir, ...entries.map((e) => e.data)]));

// og image 1200x630: dark canvas, lights, mark, wordmark, tagline
const og = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(${fontUrl});font-weight:100 900}
@font-face{font-family:JB;src:url(${monoUrl});font-weight:100 800}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#0a0a0a;color:#fafafa;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.l1{position:absolute;inset:0;background:radial-gradient(60% 70% at 78% 18%,rgba(255,77,0,.30),transparent 70%),radial-gradient(45% 55% at 8% 95%,rgba(139,92,246,.18),transparent 70%)}
.ring{position:absolute;right:-60px;top:50%;width:620px;height:620px;translate:0 -50%}
.wrap{position:absolute;left:84px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:28px;width:700px}
.eyebrow{font:500 22px/1 JB,monospace;letter-spacing:.14em;text-transform:uppercase;color:#ff8c42}
h1{font-size:132px;line-height:.95;font-weight:500;letter-spacing:-.045em}
p{font-size:34px;line-height:1.3;color:#b8b8b8;max-width:640px;letter-spacing:-.01em}
.url{position:absolute;left:84px;bottom:52px;font:500 22px JB,monospace;color:#9a9a9a}
</style><div class="l1"></div><div class="ring">${inline(mark).replace('<svg ', '<svg width="100%" height="100%" ')}</div>
<div class="wrap"><div class="eyebrow">Origin Labs design system</div><h1>Halora</h1><p>Light, glass, and motion for the web. Tokens, components, and accessible behaviors for any stack.</p></div>
<div class="url">designsystem.lab.mateuseap.com</div>`;
await shoot(og, 1200, 630, join(root, 'assets/site/og.png'));
await browser.close();
console.log('assets written');
