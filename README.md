# kab-site

The personal site of Kwabena Addai-Boateng: websites, robotics, research and photography.
Static Astro site with strict TypeScript, scoped CSS and a little native JavaScript. Built for Netlify.

This is a new site. It does not touch the current live site at kabdev.netlify.app until you choose to point that Netlify project (or a new one) at this repository.

## Local development

Requires Node 22 or newer.

```sh
npm install
npm run dev          # http://localhost:4321
```

## Preview the production build

```sh
npm run build
npm run preview      # serves dist/ at http://localhost:4321
```

## Checks

```sh
npm run check        # astro check (TypeScript + Astro diagnostics)
npm test             # unit tests (Vitest): pricing, inquiry helpers, season cutoff, lens geometry
npm run test:e2e     # browser tests (Playwright) against the production build on port 4322
npm run verify       # all of the above, in order
```

The browser tests use the installed Microsoft Edge by default. Set `PW_CHANNEL=chrome` to use Chrome, or
`PW_CHANNEL=` (empty) after `npx playwright install chromium` to use Playwright's bundled browser.
The form tests mock delivery. They never send a real inquiry.

## Where things live

| What | File |
| --- | --- |
| Name, email, location, nav | `src/config/site.ts` |
| Prices and service rows | `src/config/pricing.ts` |
| Christmas season on/off and cutoff | `src/config/season.ts` |
| Projects and case studies | `src/content/projects.ts` |
| Inquiry logic (allowlist, validation, mailto) | `src/lib/inquiry.ts` |
| Fig. 01 lens geometry | `src/lib/lens.ts`, `src/components/art/LensArt.astro` |
| Other drawings | `src/components/art/` |
| Design tokens and base styles | `src/styles/global.css` |

### Editing prices

Change the numbers in `src/config/pricing.ts`. Every page reads from there. `npm test` has a test that pins the
published prices, so update `tests/unit/pricing.test.ts` in the same change on purpose.

### Switching seasons

`src/config/season.ts`:

- `enabled: false` hides the homepage Christmas line and seasonal prices, and turns `/christmas` into a sample archive.
- `endsAt` is the first moment the offer is over, in America/New_York. It ships as `2026-12-26T00:00:00-05:00`,
  so the offer runs through December 25, 2026.

The date is checked when the site is built **and** in the visitor's browser, so an old build still hides the offer
after the cutoff. Rebuilding after December 25 removes the seasonal markup entirely. `/christmas` keeps working for
old email links. Before reusing it next year, set a new `endsAt` and confirm the price.

### Replacing media

- **Project screenshots** live in `src/assets/work/`. `node scripts/capture-work.mjs` recaptures the public sites,
  and `node scripts/crop-work.mjs <full-page-png>` crops them. Astro makes AVIF/WebP versions at build time.
- **Share images** (`public/og/*.png`) are rendered from `/og-card/[name]`: run the dev server, then `npm run make:og`.
- **Invitation video** (`public/media/invitation-sample.mp4`): with the dev server running, `npm run make:video`.
  It needs `ffmpeg` on PATH. If the MP4 is missing, the page simply hides the download link.
- **Photography**: no gallery is published yet. Add only photographs you own and have permission to share, and strip
  location data first (for example `exiftool -all= photo.jpg`).

## Hosting (free): Netlify

Netlify's free plan covers this site: static hosting, HTTPS, deploy previews, the `/booking` redirect and
**Netlify Forms** (with a monthly submission allowance on the free plan), so the inquiry form works without a server.

1. In Netlify, choose **Add new project → Import an existing project → GitHub** and pick this repository.
   Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
2. To keep the current site safe, deploy this as a **new** Netlify project first. It gets its own
   `*.netlify.app` address. Only move the `kabdev` name or a custom domain over once you're happy.
3. If the final domain is not `https://kabdev.netlify.app`, set the environment variable `SITE_URL` in Netlify
   (and update `public/robots.txt`) so canonical URLs, the sitemap and share images point to the right place.
4. Only the production deploy is indexable. Pages are marked `noindex` unless Netlify builds with `CONTEXT=production`,
   so deploy previews, branch deploys and local builds stay out of search.

### Form delivery

The form is a standard Netlify form (`name="inquiry"`, honeypot `bot-field`). It is **not proven live yet**:
delivery needs account setup.

1. Netlify → Project configuration → **Forms** → enable **form detection**, then redeploy.
   The `inquiry` form should appear under Forms.
2. Forms → **Form notifications** → add an email notification to `amabio124@gmail.com`.
3. Verify once, yourself: submit one real inquiry on the production site from your own address.
   Check it appears under Forms and that the notification email arrives. Don't send tests to anyone else.

What the visitor sees:

- Server accepted the post: "Your inquiry was submitted. Your date is still unconfirmed." It never says an email
  was delivered or a date booked.
- Error or offline: their text stays in the form, with **Open email draft** (a pre-filled `mailto:`) and **Copy my message**.
- No JavaScript: the browser posts straight to Netlify and lands on `/contact/thanks`.

On any other host, the fetch fails (no Netlify Forms), so visitors always get the email fallback, never a fake success.

## Rolling back

- On Netlify: **Deploys** → pick an earlier deploy → **Publish deploy**.
- In git: `git revert <commit>` and push.
- Your old site is untouched. Its Netlify project keeps serving until you change it.

## Notes

- Fonts: Source Serif 4 and Inter, self-hosted Latin subsets in `public/fonts` (SIL Open Font License, see the `OFL-*.txt` files there).
- No trackers, no analytics, no third-party requests at runtime.

## GitHub Pages

The site is also published at **https://py-piorg.github.io/kab-site/** by `.github/workflows/pages.yml` on every push to `main`.

- `npm run build:pages` builds normally, then `scripts/pages-base.mjs` moves every internal link, asset and absolute URL under `/kab-site/`. Needs `BASE_PATH=/kab-site` and `SITE_URL=https://py-piorg.github.io`. In Git Bash, prefix with `MSYS_NO_PATHCONV=1` so `/kab-site` isn't turned into a Windows path.
- GitHub Pages can't receive form posts, so that build sets `PUBLIC_FORM_MODE=email`: the inquiry form checks the fields, then prepares an email draft to the public address instead of posting. Nothing claims to have been sent. The Netlify build keeps Netlify Forms.
- `/booking` has no server redirect on Pages; the page itself forwards to `/contact`, keeping the query string.
- To stop publishing: repository **Settings → Pages → Unpublish site**, or delete the workflow.
