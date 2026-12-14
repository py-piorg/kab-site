// Captures screenshots of real, public project sites for the Work section.
// Usage: node scripts/capture-work.mjs   (uses installed Microsoft Edge via Playwright)
import { chromium } from '@playwright/test';

const targets = [
  ['ecmad', 'https://everyonecanmakeadifference.netlify.app/'],
  ['ontime', 'https://ontime-healthcare.netlify.app/'],
  ['sunset', 'https://sunsetdrugabuse.netlify.app/'],
  ['recovery', 'https://recovery-redemption.vercel.app/'],
  ['fearfully', 'https://fearfully-wonderfully-made.netlify.app/'],
];

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
for (const [name, url] of targets) {
  for (const [suffix, viewport] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: suffix === 'phone' ? 2 : 1 });
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(2500);
      await page.screenshot({ path: `src/assets/work/${name}-${suffix}.png` });
      console.log('ok', name, suffix);
    } catch (e) {
      console.log('fail', name, suffix, e.message);
    }
    await page.close();
  }
}
await browser.close();
