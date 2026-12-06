// Shared helpers for the browser based checks: serve site-dist through route interception (no server needed).
import { chromium } from 'playwright-core';
import { readFile, access } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DIST = join(root, 'site-dist');
export const ORIGIN = 'https://local.test';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };

export async function launch() {
  const candidates = [process.env.CHROMIUM_PATH, '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable'].filter(Boolean);
  for (const executablePath of candidates) {
    try {
      await access(executablePath);
      return await chromium.launch({ executablePath, args: ['--no-sandbox'] });
    } catch { /* try next */ }
  }
  throw new Error('No Chromium found. Set CHROMIUM_PATH.');
}

export async function serve(context) {
  await context.route(`${ORIGIN}/**`, async (route) => {
    let p = decodeURIComponent(new URL(route.request().url()).pathname);
    if (p.endsWith('/')) p += 'index.html';
    try {
      const body = await readFile(join(DIST, p));
      await route.fulfill({ body, contentType: MIME[extname(p)] || 'application/octet-stream' });
    } catch {
      let body = '';
      try { body = await readFile(join(DIST, '404.html')); } catch { /* none */ }
      await route.fulfill({ status: 404, body, contentType: 'text/html' });
    }
  });
}

export async function pageList() {
  const xml = await readFile(join(DIST, 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>https:\/\/designsystem\.lab\.mateuseap\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
}
