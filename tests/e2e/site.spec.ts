import { test, expect, type Page } from '@playwright/test';

const routes = ['/', '/work', '/services', '/research', '/about', '/photography', '/business', '/christmas', '/contact',
  '/work/everyone-can-make-a-difference', '/work/ontime-healthcare', '/work/ministry-websites', '/work/frc-team-7153',
  '/work/sunset-drug-abuse', '/work/autonomous-leaf-collector', '/work/triple-a-gas'];

const noOverflow = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

test.describe('routes', () => {
  for (const r of routes) {
    test(`${r} renders with one h1, a title and working images`, async ({ page }) => {
      const res = await page.goto(r);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1, [role="heading"][aria-level="1"]:visible')).toHaveCount(1);
      await expect(page).toHaveTitle(/Kwabena Addai-Boateng/);
      await expect(page.locator('main#main')).toBeVisible();
      await expect(page.locator(`a[href^="mailto:amabio124@gmail.com"]`).first()).toBeAttached();
      // every image on the page loads (no missing assets)
      const broken = await page.evaluate(async () => {
        const imgs = [...document.images];
        imgs.forEach((i) => (i.loading = 'eager'));
        await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => ((i.onload = r), (i.onerror = r))))));
        return imgs.filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src);
      });
      expect(broken).toEqual([]);
    });
  }
  test('unknown routes get a useful 404', async ({ page }) => {
    const res = await page.goto('/no-such-page');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Out of focus.');
    await expect(page.getByRole('link', { name: /Start a project/ }).last()).toBeVisible();
  });
  test('/booking resolves to the contact flow and keeps the service', async ({ page }) => {
    await page.goto('/booking?type=christmas');
    await expect(page).toHaveURL(/\/contact\?type=christmas/);
    await expect(page.locator('#f-type')).toHaveValue('christmas');
  });
  test('internal links all resolve', async ({ page, request }) => {
    const seen = new Set<string>();
    for (const r of ['/', '/work', '/business', '/christmas', '/services']) {
      await page.goto(r);
      const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
      hrefs.forEach((h) => seen.add(h.split('#')[0]!.split('?')[0]!));
    }
    for (const h of seen) {
      if (!h) continue;
      const res = await request.get(h, { maxRedirects: 0 });
      expect(res.status(), h).toBeLessThan(400);
    }
  });
});

test.describe('prices', () => {
  test('business page shows each starting price on the right row', async ({ page }) => {
    await page.goto('/business');
    const row = (name: string) => page.locator('.service-row', { has: page.getByRole('heading', { name, exact: true }) });
    await expect(row('Simple edits')).toContainText('$75');
    await expect(row('A small page or gallery')).toContainText('$95');
    await expect(row('Inquiry form')).toContainText('$115');
    await expect(row('Interactive tool')).toContainText('$175');
    await expect(row('Larger builds')).toContainText('By quote');
  });
  test('prices stay with their rows on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/business');
    const row = page.locator('.service-row').first();
    const nameBox = await row.locator('.name').boundingBox();
    const priceBox = await row.locator('.price').boundingBox();
    expect(Math.abs(nameBox!.y - priceBox!.y)).toBeLessThan(20);
    await noOverflow(page);
  });
});

test.describe('phone navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test('Menu opens, Escape closes and focus returns', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Menu' });
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav.getByRole('link', { name: 'Research' })).toBeHidden();
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getByRole('link', { name: 'Research' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(btn).toBeFocused();
  });
  test('only one navigation is exposed', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Start a project' }).first()).toBeAttached();
  });
  test('the homepage action appears before the artwork', async ({ page }) => {
    await page.goto('/');
    const action = await page.getByRole('link', { name: 'See selected work' }).boundingBox();
    expect(action!.y + action!.height).toBeLessThan(844);
    const art = await page.locator('.hero-art').boundingBox();
    expect(action!.y).toBeLessThan(art!.y);
  });
});

test.describe('no horizontal scrolling at 320px', () => {
  test.use({ viewport: { width: 320, height: 640 } });
  for (const r of ['/', '/business', '/christmas', '/contact', '/work', '/work/ministry-websites', '/research', '/services', '/photography', '/about']) {
    test(r, async ({ page }) => {
      await page.goto(r);
      await noOverflow(page);
      await expect(page.locator('.sig-short')).toHaveText('K. Addai-Boateng');
    });
  }
});

test.describe('inquiry form', () => {
  test('preselects the service from the link', async ({ page }) => {
    await page.goto('/contact?type=photography');
    await expect(page.locator('#f-type')).toHaveValue('photography');
    await expect(page.locator('[data-chosen]')).toContainText('Photography');
    await expect(page.locator('[data-group="photography"]')).toBeVisible();
    await expect(page.locator('[data-group="christmas"]')).toBeHidden();
  });
  test('ignores unknown service values', async ({ page }) => {
    await page.goto('/contact?type=%3Cimg%20src%3Dx%3E');
    await expect(page.locator('#f-type')).toHaveValue('general');
    await expect(page.locator('[data-chosen]')).toBeHidden();
  });
  test('shows an accessible error summary', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('link')).toHaveCount(3);
    await expect(page.locator('#f-name')).toHaveAttribute('aria-invalid', 'true');
    await summary.getByRole('link', { name: /email/i }).click();
    await expect(page.locator('#f-email')).toBeFocused();
  });

  const fill = async (page: Page) => {
    await page.fill('#f-name', 'Test Person');
    await page.fill('#f-email', 'test@example.org');
    if (await page.locator('[data-flexible]').isVisible()) await page.check('[data-flexible]');
    await page.fill('#f-message', 'Testing the form with mocked delivery.');
  };

  test('success message only after the server accepts (mocked)', async ({ page }) => {
    let body = '';
    await page.route('**/', (route) => {
      if (route.request().method() !== 'POST') return route.continue();
      body = route.request().postData() ?? '';
      return route.fulfill({ status: 200, body: 'ok' });
    });
    await page.goto('/contact?type=christmas');
    await fill(page);
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    await expect(page.locator('[data-success]')).toBeVisible();
    await expect(page.locator('[data-success]')).toContainText('Your inquiry was submitted.');
    await expect(page.locator('[data-success]')).toContainText('Your date is still unconfirmed.');
    expect(body).toContain('form-name=inquiry');
    expect(body).toContain('type=christmas');
    expect(body).not.toContain('event-date'); // disabled while the date is flexible
  });

  test('server error keeps input and offers email draft and copy (mocked)', async ({ page }) => {
    await page.route('**/', (route) => (route.request().method() === 'POST' ? route.fulfill({ status: 500 }) : route.continue()));
    await page.goto('/contact?type=business');
    await fill(page);
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    const fb = page.locator('[data-fallback]');
    await expect(fb).toBeVisible();
    await expect(fb).toContainText('wasn’t sent');
    await expect(page.locator('[data-success]')).toBeHidden();
    await expect(page.locator('#f-message')).toHaveValue('Testing the form with mocked delivery.');
    const href = await page.locator('[data-mailto]').getAttribute('href');
    expect(href).toMatch(/^mailto:amabio124@gmail\.com\?subject=Website%20inquiry%20from%20Test%20Person&body=/);
    expect(decodeURIComponent(href!.split('body=')[1]!)).toContain('Testing the form with mocked delivery.');
    await expect(fb.getByRole('button', { name: 'Copy my message' })).toBeVisible();
  });

  test('offline keeps input and never claims success', async ({ page, context }) => {
    let posted = false;
    await page.route('**/', (route) => {
      if (route.request().method() === 'POST') posted = true;
      return route.continue();
    });
    await page.goto('/contact');
    await fill(page);
    await context.setOffline(true);
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    await expect(page.locator('[data-fallback]')).toContainText('offline');
    await expect(page.locator('[data-success]')).toBeHidden();
    expect(posted).toBe(false);
    await context.setOffline(false);
  });
});

test.describe('interactions', () => {
  test('lens toggles label and respects reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Assemble lens' });
    const barrel = page.locator('[data-part="barrel"]').first();
    const before = await barrel.getAttribute('transform');
    await btn.click();
    await expect(page.getByRole('button', { name: 'Explode view' })).toBeVisible();
    expect(await barrel.getAttribute('transform')).not.toBe(before); // immediate, no animation wait
  });
  test('lens assembles with motion, seats the parts and explodes again', async ({ page }) => {
    await page.goto('/');
    const parts = ['barrel', 'aperture', 'glass'].map((n) => page.locator(`[data-part="${n}"]`).first());
    const start = await Promise.all(parts.map((p) => p.getAttribute('transform')));
    await page.getByRole('button', { name: 'Assemble lens' }).click();
    // The glass moves first (the barrel waits ~240 ms), so sample it part-way through.
    await page.waitForTimeout(400);
    const mid = await parts[2]!.getAttribute('transform');
    await page.waitForTimeout(1200);
    const end = await Promise.all(parts.map((p) => p.getAttribute('transform')));
    expect(end).toEqual(['translate(-193 0)', 'translate(-25 0)', 'translate(-9 0)']);
    expect(mid).not.toBe(start[2]);
    expect(mid).not.toBe(end[2]); // seen part-way, so it moved rather than jumped
    await page.getByRole('button', { name: 'Explode view' }).click();
    await page.waitForTimeout(1500);
    expect(await Promise.all(parts.map((p) => p.getAttribute('transform')))).toEqual(start);
  });
  test('scroll reveals never leave content hidden', async ({ page }) => {
    await page.goto('/');
    for (let y = 0; y < 8000; y += 500) {
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(1200);
    const hidden = await page.locator('[data-reveal]:not(.is-in)').count();
    expect(hidden).toBe(0);
  });
  test('the lens art never blocks clicks', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('svg.lens').evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
  });
  test('slide gallery: buttons and arrow keys', async ({ page }) => {
    await page.goto('/christmas');
    const deck = page.locator('[data-deck]');
    await expect(deck.locator('[data-pos]')).toHaveText('Slide 1 of 5');
    await deck.getByRole('button', { name: 'Next slide' }).click();
    await expect(deck.locator('[data-pos]')).toHaveText('Slide 2 of 5');
    await deck.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(deck.locator('[data-pos]')).toHaveText('Slide 4 of 5');
    await page.keyboard.press('ArrowLeft');
    await expect(deck.locator('[data-pos]')).toHaveText('Slide 3 of 5');
    await expect(deck.locator('.slide.is-active')).toHaveAttribute('aria-label', /Scripture reading/);
  });
  test('invitation plays, pauses and replays; never autoplays', async ({ page }) => {
    await page.goto('/christmas');
    const inv = page.locator('[data-invite]');
    await expect(inv).not.toHaveClass(/is-playing/);
    await inv.getByRole('button', { name: 'Play preview' }).click();
    await expect(inv).toHaveClass(/is-playing/);
    await inv.getByRole('button', { name: 'Pause' }).click();
    await expect(inv).toHaveClass(/is-paused/);
    await inv.getByRole('button', { name: 'Resume' }).click();
    await expect(inv).not.toHaveClass(/is-paused/);
    await expect(page.locator('a[href="/media/invitation-sample.mp4"]')).toBeAttached();
  });
  test('food truck demo builds and resets a pickup summary', async ({ page }) => {
    await page.goto('/business');
    const demo = page.locator('[data-truck]');
    await demo.locator('.stop', { hasText: 'Saturday' }).click();
    await expect(demo.locator('[data-panel="sat"]')).toBeVisible();
    await demo.getByRole('button', { name: 'One more Chicken arepa' }).click();
    await demo.getByRole('button', { name: 'One more Chicken arepa' }).click();
    await expect(demo.locator('[data-summary]')).toContainText('2 × Chicken arepa');
    await expect(demo.locator('[data-summary]')).toContainText('Saturday');
    await expect(demo.locator('[data-summary]')).toContainText('$18');
    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(demo.locator('[data-summary]')).toHaveText('Add something to see a summary.');
  });
  test('catering demo updates its preview', async ({ page }) => {
    await page.goto('/business');
    const demo = page.locator('[data-catering]');
    await demo.getByLabel('Guests', { exact: true }).fill('90');
    await expect(demo.locator('[data-cat-preview]')).toContainText('90 guests');
    await expect(demo.locator('[data-cat-preview]')).toContainText('6 full trays');
  });
});

test.describe('seasonal cutoff', () => {
  test('promotion shows before the cutoff', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-20T12:00:00-05:00'));
    await page.goto('/');
    await expect(page.getByRole('link', { name: /\$150 media package/ })).toBeVisible();
  });
  test('after December 25 the promotion hides and /christmas becomes an archive', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-26T00:00:01-05:00'));
    await page.goto('/');
    await expect(page.getByRole('link', { name: /\$150 media package/ })).toBeHidden();
    await page.goto('/christmas');
    await expect(page.getByText('Christmas media samples').first()).toBeVisible();
    for (const l of await page.getByRole('link', { name: 'Ask about your date' }).all()) await expect(l).toBeHidden();
    await expect(page.getByRole('link', { name: 'Ask about a project' }).first()).toBeVisible();
    await expect(page.locator('.pkg-price')).toBeHidden();
    await page.goto('/photography');
    await expect(page.getByText('This Christmas')).toBeHidden();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('content, navigation and the form are still usable', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('I build websites');
    await page.goto('/contact');
    await expect(page.locator('form[name="inquiry"][data-netlify="true"]')).toBeVisible();
    await expect(page.locator('input[name="bot-field"]')).toBeAttached();
    await page.goto('/christmas');
    await expect(page.locator('[data-slide]')).toHaveCount(5);
    await expect(page.locator('[data-slide]').nth(4)).toBeVisible();
  });
});
