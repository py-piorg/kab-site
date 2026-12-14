// Usage: node scripts/shoot.mjs <base-url> <outdir> <path[,path...]> [widths]
// Captures full-page screenshots at each width for visual review.
import { chromium } from '@playwright/test';
const [, , base = 'http://localhost:4321', out = 'screenshots', paths = '/', widths = '1440,390'] = process.argv;
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
for (const w of widths.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of paths.split(',')) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    const name = (p === '/' ? 'home' : p.replace(/^\//, '').replace(/[/?=&]/g, '_')) + `-${w}`;
    const full = process.env.FULL !== '0';
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: full });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log(name, overflow ? 'HORIZONTAL OVERFLOW' : 'ok');
  }
  await ctx.close();
}
await browser.close();
