// Crops raw captures into the figures used on the site. Run after capture-work.mjs.
import sharp from 'sharp';
const [,, fullEcmad] = process.argv;
const d = 'src/assets/work/';
const jobs = [
  [fullEcmad, 'ecmad-contact.png', { left: 0, top: 2690, width: 1440, height: 990 }],
  [fullEcmad, 'ecmad-top.png', { left: 0, top: 0, width: 1440, height: 380 }],
  [d + 'ontime-desktop.png', 'ontime-hero.png', { left: 0, top: 72, width: 1440, height: 828 }],
  [d + 'sunset-desktop.png', 'sunset-hero.png', { left: 0, top: 68, width: 1440, height: 832 }],
];
for (const [src, out, r] of jobs) { await sharp(src).extract(r).toFile(d + out); console.log(out); }
