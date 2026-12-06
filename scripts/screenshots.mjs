// Screenshots of key pages, both themes and viewports. Usage: node scripts/screenshots.mjs [outDir]
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { launch, serve, ORIGIN } from './browser.mjs';

const out = process.argv[2] || '/tmp/shots3/halora';
await mkdir(out, { recursive: true });
const browser = await launch();
const targets = [
  ['landing', '/', true],
  ['tokens', '/docs/tokens/', true],
  ['button', '/components/button/', false],
  ['dialog', '/components/dialog/', false],
  ['card', '/components/card/', false],
  ['introduction', '/docs/introduction/', false],
];
const sizes = [['desktop', 1440, 900], ['phone', 390, 844]];
const brandsFor = (name) => (['landing', 'tokens'].includes(name) ? ['origin', 'gabarito'] : ['origin']);
for (const [sizeName, width, height] of sizes) {
  for (const theme of ['light', 'dark']) {
    for (const [name, path, full] of targets) {
      for (const brand of brandsFor(name)) {
        const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
        await context.addInitScript(([t, b]) => { try { localStorage.setItem('halora-theme', t); localStorage.setItem('halora-brand', b); } catch { /* ignore */ } }, [theme, brand]);
        await serve(context);
        const page = await context.newPage();
        await page.goto(ORIGIN + path, { waitUntil: 'load' });
        await page.waitForTimeout(500);
        const file = join(out, `${name}-${sizeName}-${theme}${brand === 'origin' ? '' : '-' + brand}.png`);
        await page.screenshot({ path: file, fullPage: full });
        await context.close();
      }
    }
  }
}
await browser.close();
console.log('screenshots in', out);
