// axe-core through Playwright on the landing page and every documentation page, in both themes.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { launch, serve, pageList, ORIGIN } from './browser.mjs';

const require = createRequire(import.meta.url);
const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const only = process.env.A11Y_PAGES ? process.env.A11Y_PAGES.split(',') : null;
const browser = await launch();
const pages = (await pageList()).filter((p) => !only || only.includes(p));
const failures = [];
let checks = 0;
for (const theme of ['light', 'dark']) {
  for (const brand of ['halora', 'forest', 'mono']) {
    // all pages in the default brand, a subset in the others to keep CI fast. Forest has dark ink on the accent, Mono is grayscale.
    const subset = ['/', '/docs/tokens/', '/docs/theming/', '/components/button/', '/components/card/', '/components/input/', '/components/alert/', '/components/tabs/', '/components/table/', '/components/media-frame/'];
    const list = brand === 'halora' ? pages : pages.filter((p) => subset.includes(p));
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    await context.addInitScript(([t, b]) => {
      try { localStorage.setItem('halora-theme', t); localStorage.setItem('halora-brand', b); } catch { /* ignore */ }
    }, [theme, brand]);
    await serve(context);
    for (const path of list) {
      const page = await context.newPage();
      await page.goto(ORIGIN + path, { waitUntil: 'load' });
      await page.waitForTimeout(100);
      await page.evaluate(axeSource);
      const result = await page.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }));
      checks += 1;
      for (const v of result.violations) failures.push(`[${brand} ${theme}] ${path}: ${v.id} (${v.impact}) ${v.help}\n    ${v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n').slice(1, 2).join(' ')).join('\n    ')}`);
      await page.close();
    }
    await context.close();
  }
}
await browser.close();
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log(`axe: no violations across ${checks} page renders (light and dark, halora, forest, and mono)`);
