// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Final public domain. Override with SITE_URL when the domain changes.
const site = process.env.SITE_URL ?? 'https://kabdev.netlify.app';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // /booking only redirects to /contact; keep it out of the sitemap.
      filter: (page) => !page.includes('/booking') && !page.includes('/og-card') && !page.includes('/contact/thanks'),
    }),
  ],
  devToolbar: { enabled: false },
});
