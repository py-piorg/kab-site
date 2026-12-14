// Measures LCP and CLS on a throttled phone profile (CDP): 4x CPU slowdown,
// 1.6 Mbps down / 750 kbps up, 150 ms RTT. Usage: node scripts/measure.mjs [base-url]
import { chromium } from '@playwright/test';
const base = process.argv[2] ?? 'http://localhost:4322';
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
for (const path of ['/', '/business', '/christmas', '/contact']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__lcp = 0; window.__cls = 0;
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), bytes: performance.getEntriesByType('resource').reduce((s, e) => s + (e.transferSize || 0), 0) + (performance.getEntriesByType('navigation')[0]?.transferSize || 0) }));
  console.log(path.padEnd(12), `LCP ${r.lcp} ms`, `CLS ${r.cls}`, `transfer ${(r.bytes / 1024).toFixed(0)} KB`);
  await ctx.close();
}
await browser.close();
