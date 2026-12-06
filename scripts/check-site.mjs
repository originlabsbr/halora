// Renders every page of the built site and fails on console errors, failed requests, overflow at 320px,
// a missing single h1, or missing SEO tags.
import { launch, serve, pageList, ORIGIN } from './browser.mjs';

const browser = await launch();
const pages = await pageList();
const problems = [];
for (const [width, height] of [[1280, 800], [320, 640]]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'no-preference' });
  await serve(context);
  for (const path of pages) {
    const page = await context.newPage();
    const issues = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') issues.push(`console ${m.type()}: ${m.text()}`); });
    page.on('pageerror', (e) => issues.push(`pageerror: ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 400) issues.push(`HTTP ${r.status()} ${r.url()}`); });
    await page.goto(ORIGIN + path, { waitUntil: 'load' });
    await page.waitForTimeout(150);
    const info = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      og: !!document.querySelector('meta[property="og:image"]'),
      ld: !!document.querySelector('script[type="application/ld+json"]'),
      lang: document.documentElement.lang,
    }));
    if (info.h1 !== 1) issues.push(`expected one h1, found ${info.h1}`);
    if (info.overflow > 0) issues.push(`horizontal overflow of ${info.overflow}px at ${width}px`);
    if (!info.title || !info.desc || !info.canonical || !info.og || !info.ld || !info.lang) issues.push(`missing SEO tags ${JSON.stringify(info)}`);
    for (const i of issues) problems.push(`[${width}] ${path}: ${i}`);
    await page.close();
  }
  await context.close();
}
await browser.close();
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`site check ok: ${pages.length} pages at 1280 and 320 wide, no console errors`);
