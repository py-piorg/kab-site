// Renders share images from the real typography and artwork.
// Usage: npm run dev (or preview) in another terminal, then: node scripts/make-og.mjs [base-url]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const base = process.argv[2] ?? 'http://localhost:4321';
const names = ['home', 'business', 'christmas', 'contact', 'work', 'services', 'research', 'about', 'photography'];
mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const n of names) {
  await page.goto(`${base}/og-card/${n}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${n}.png`, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log('og', n);
}
await browser.close();
