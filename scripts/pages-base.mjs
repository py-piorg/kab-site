// Rewrites a finished build in dist/ so it works from a subfolder, such as a GitHub
// Pages project site (https://<user>.github.io/<repo>/).
//
// Usage: BASE_PATH=/kab-site SITE_URL=https://py-piorg.github.io node scripts/pages-base.mjs
//
// The site is written with root-relative links ("/contact", "/_astro/…"). This script
// prefixes them with BASE_PATH in HTML, CSS, XML and the few inline scripts that build
// URLs, and moves absolute links on SITE_URL under the same path.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const base = (process.env.BASE_PATH ?? '').replace(/\/+$/, '');
const site = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
if (!base || !base.startsWith('/')) {
  console.error('Set BASE_PATH, for example BASE_PATH=/kab-site');
  process.exit(1);
}
const dist = new URL('../dist/', import.meta.url);
const strip = base.slice(1); // "kab-site"

/** "/x" → "/kab-site/x", leaving protocol-relative and already-prefixed paths alone. */
const fix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(`${base}/`) && url !== base ? base + url : url);

function rewriteCss(text) {
  return text.replace(/url\(\s*(['"]?)(\/[^'")]*)\1\s*\)/g, (_, q, u) => `url(${q}${fix(u)}${q})`);
}

function rewriteHtml(text) {
  let out = text
    // Single-URL attributes.
    .replace(/\b(href|src|action|poster|data-src)=(["'])(\/[^"']*)\2/g, (_, attr, q, u) => `${attr}=${q}${fix(u)}${q}`)
    // srcset lists.
    .replace(/\b(srcset)=(["'])([^"']*)\2/g, (_, attr, q, list) =>
      `${attr}=${q}${list
        .split(',')
        .map((part) => part.trim().replace(/^(\/\S*)/, (u) => fix(u)))
        .join(', ')}${q}`,
    )
    // Meta refresh: content="0; url=/contact".
    .replace(/(url=)(\/[^"'\s;]*)/gi, (_, k, u) => k + fix(u))
    // Inline redirects in scripts.
    .replace(/(location\.replace\(\s*)(['"])(\/[^'"]*)\2/g, (_, call, q, u) => `${call}${q}${fix(u)}${q}`);
  out = rewriteCss(out);
  if (site) out = out.split(`${site}/`).join(`${site}${base}/`).split(`${site}${base}${base}/`).join(`${site}${base}/`);
  return out;
}

function rewriteXmlOrText(text) {
  if (!site) return text;
  return text.split(`${site}/`).join(`${site}${base}/`).split(`${site}${base}${base}/`).join(`${site}${base}/`);
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let count = 0;
for await (const file of walk(dist.pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const ext = extname(file);
  const handler = ext === '.html' ? rewriteHtml : ext === '.css' ? rewriteCss : ext === '.xml' || ext === '.txt' ? rewriteXmlOrText : null;
  if (!handler) continue;
  const before = await readFile(file, 'utf8');
  const after = handler(before);
  if (after !== before) {
    await writeFile(file, after);
    count++;
  }
}
console.log(`pages-base: rewrote ${count} files under ${base}/ (${strip})`);
