// Exports the invitation sample as a small silent MP4 plus a poster frame.
// Frames are rendered deterministically by seeking the page's CSS animations,
// then encoded with the system ffmpeg. Needs a dev or preview server and ffmpeg on PATH.
// Usage: node scripts/make-video.mjs [base-url]
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
const base = process.argv[2] ?? 'http://localhost:4321';
const W = 720, H = 900, FPS = 24, SECONDS = 18;
const tmp = 'scripts/.video-tmp';
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });
mkdirSync('public/media', { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto(`${base}/og-card/invitation`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
for (let f = 0; f < FPS * SECONDS; f++) {
  const ms = (f / FPS) * 1000;
  await page.evaluate((t) => document.getAnimations().forEach((a) => (a.currentTime = t)), ms);
  await page.screenshot({ path: `${tmp}/f${String(f).padStart(4, '0')}.png` });
}
await browser.close();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${tmp}/f%04d.png`, '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '26', '-preset', 'slow', '-movflags', '+faststart', 'public/media/invitation-sample.mp4']);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${tmp}/f${String(FPS * SECONDS - 1).padStart(4, '0')}.png`, '-q:v', '4', 'public/media/invitation-poster.jpg']);
rmSync(tmp, { recursive: true, force: true });
console.log('wrote public/media/invitation-sample.mp4');
