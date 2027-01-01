import { expect, test } from '@playwright/test';

import { BOOKING_URL, LEGAL_PAGES, PAGES } from './routes';

const ALL_PAGES = [...PAGES, ...Object.keys(LEGAL_PAGES)];
const WIDTHS = [320, 375, 390, 768, 1024, 1366, 1440, 1920];

test.describe('every page', () => {
  for (const path of ALL_PAGES) {
    test(`${path} loads cleanly with one h1 and an ordered outline`, async ({ page }) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(error.message));

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('main')).toHaveCount(1);

      const outline = await page
        .locator('h1, h2, h3, h4, h5, h6')
        .evaluateAll((headings) => headings.map(({ tagName }) => Number(tagName[1])));
      expect(outline[0]).toBe(1);
      for (const [index, level] of outline.entries()) {
        expect(level - (outline[index - 1] ?? 0), `heading ${index + 1}`).toBeLessThanOrEqual(1);
      }

      const duplicateIds = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(({ id }) => id);
        return ids.filter((id, index) => ids.indexOf(id) !== index);
      });
      expect(duplicateIds).toEqual([]);
      expect(problems).toEqual([]);
    });
  }

  for (const width of WIDTHS) {
    test(`no page scrolls sideways at ${width}px`, async ({ page, isMobile }) => {
      test.skip(isMobile, 'Widths are set by hand; one project is enough.');
      test.slow();
      await page.setViewportSize({ width, height: 900 });
      for (const path of ALL_PAGES) {
        await page.goto(path);
        const excess = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(excess, path).toBeLessThanOrEqual(0);
      }
    });
  }

  test('images load and have alternative text', async ({ page, isMobile }) => {
    test.skip(isMobile, 'The same images are used on phones.');
    test.slow();
    for (const path of PAGES) {
      await page.goto(path);
      for (const image of await page.locator('img').all()) {
        expect(await image.getAttribute('alt'), path).not.toBeNull();
        await image.evaluate((element: HTMLImageElement) => {
          element.loading = 'eager';
        });
        await expect
          .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth), {
            message: `${path}: ${await image.getAttribute('src')}`,
          })
          .toBeGreaterThan(0);
      }
    }
  });

  test('internal links and anchors lead somewhere', async ({ request, isMobile }) => {
    test.skip(isMobile, 'Links are the same on phones.');
    test.slow();
    const html = new Map<string, string>();
    const read = async (path: string) => {
      if (!html.has(path)) {
        const response = await request.get(path, { maxRedirects: 0 });
        expect(response.status(), path).toBe(200);
        html.set(path, await response.text());
      }
      return html.get(path)!;
    };

    for (const from of ALL_PAGES) {
      const hrefs = [...(await read(from)).matchAll(/<a [^>]*?href="([^"]*)"/g)].map(
        ([, href]) => href!,
      );
      expect(hrefs.length).toBeGreaterThan(10);
      for (const href of new Set(hrefs)) {
        expect(href, `placeholder link on ${from}`).not.toMatch(/^#?$/);
        if (/^(mailto:|tel:)/.test(href)) continue;
        if (href.startsWith('http')) {
          expect(href, from).toMatch(/^https:\/\//);
          continue;
        }
        const [path, anchor] = href.split('#');
        const target = await read(path || from);
        if (anchor) expect(target, `${from} links to ${href}`).toContain(`id="${anchor}"`);
      }
    }
  });
});

test('unknown addresses and unpublished case studies return the custom 404 page', async ({
  page,
}) => {
  for (const path of ['/this-page-does-not-exist/', '/case-studies/no-such-project/']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('find that page');
    await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
  }
});

test('the retired case studies redirect and are not mentioned anywhere', async ({ request }) => {
  for (const slug of ['lumen-aesthetics', 'nivocraft-website']) {
    const response = await request.get(`/case-studies/${slug}/`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()['location']).toContain('/case-studies/shubh-global-trade/');
  }
  for (const path of [...PAGES, '/sitemap.xml']) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/case-studies\/(lumen-aesthetics|nivocraft-website)/);
  }
});

test('the retired HVAC page permanently redirects to the industries page', async ({ request }) => {
  const response = await request.get('/industries/hvac/', { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(new URL(response.headers()['location']!, 'http://localhost').pathname).toBe(
    '/industries/',
  );
});

test('the admin panel address of the client project is never published', async ({ request }) => {
  for (const path of [...PAGES, '/sitemap.xml']) {
    expect(await (await request.get(path)).text(), path).not.toMatch(/sgtadmin/i);
  }
});

test('every booking button goes to the same calendar', async ({ request }) => {
  for (const path of PAGES) {
    const page = await (await request.get(path)).text();
    const links = [...page.matchAll(/href="(https:\/\/cal\.com[^"]*)"/g)].map(([, href]) => href);
    expect(links.length, path).toBeGreaterThan(0);
    expect(new Set(links), path).toEqual(new Set([BOOKING_URL]));
  }
});

test.describe('seo infrastructure', () => {
  test('non-production builds block indexing', async ({ request }) => {
    expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
    expect((await request.get('/')).headers()['x-robots-tag']).toContain('noindex');
  });

  test('the sitemap lists exactly the public pages', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      ([, url]) => new URL(url!).pathname,
    );
    expect(paths.sort()).toEqual([...PAGES].sort());
  });

  test('titles, descriptions and canonicals are unique and sized for results', async ({
    request,
  }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of PAGES) {
      const html = await (await request.get(path)).text();
      const title = /<title>([^<]+)<\/title>/.exec(html)![1]!.replace(/&amp;/g, '&');
      const description = /<meta name="description" content="([^"]+)"/.exec(html)![1]!;
      const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)![1]!;
      expect(title.length, title).toBeLessThanOrEqual(65);
      expect(title).toContain('NivoCraft');
      expect(description.length, path).toBeGreaterThan(70);
      expect(description.length, path).toBeLessThanOrEqual(165);
      expect(new URL(canonical).pathname).toBe(path);
      expect(html).toContain('property="og:image"');
      titles.add(title);
      descriptions.add(description);
    }
    expect(titles.size).toBe(PAGES.length);
    expect(descriptions.size).toBe(PAGES.length);
  });

  test('structured data parses and matches the visible page', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Structured data does not depend on the device.');
    const expected: Record<string, string[]> = {
      '/': ['Organization', 'WebSite', 'FAQPage'],
      '/services/ai-automation/': ['Service', 'BreadcrumbList', 'FAQPage'],
      '/services/website-development/': ['Service', 'BreadcrumbList', 'FAQPage'],
      '/services/ai-consulting/': ['Service', 'BreadcrumbList', 'FAQPage'],
      '/industries/med-spas/': ['Service', 'BreadcrumbList', 'FAQPage'],
      '/case-studies/shubh-global-trade/': ['CreativeWork', 'BreadcrumbList'],
      '/about/': ['Person', 'BreadcrumbList'],
    };
    for (const [path, types] of Object.entries(expected)) {
      await page.goto(path);
      const items = (
        await page
          .locator('script[type="application/ld+json"]')
          .evaluateAll((scripts) => scripts.map(({ textContent }) => textContent ?? ''))
      ).flatMap((json) => JSON.parse(json) as Record<string, unknown>[]);
      const found = items.map((item) => item['@type']);
      for (const type of types) {
        expect(
          found.filter((value) => value === type),
          `${type} on ${path}`,
        ).toHaveLength(1);
      }
      const faq = items.find((item) => item['@type'] === 'FAQPage') as
        { mainEntity: { name: string }[] } | undefined;
      if (faq) {
        await expect(page.locator('#faq details')).toHaveCount(faq.mainEntity.length);
        for (const { name } of faq.mainEntity) {
          await expect(page.locator('#faq summary').filter({ hasText: name })).toHaveCount(1);
        }
      }
    }
  });

  test('social preview cards are served', async ({ request }) => {
    for (const card of [
      'default',
      'ai-automation',
      'website-development',
      'ai-consulting',
      'med-spas',
    ]) {
      const response = await request.get(`/og/${card}.png`);
      expect(response.headers()['content-type'], card).toBe('image/png');
    }
    expect((await request.get('/favicon.ico')).ok()).toBe(true);
  });
});

test('responses carry the security headers', async ({ request }) => {
  const headers = (await request.get('/')).headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('SAMEORIGIN');
  expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['permissions-policy']).toContain('camera=()');
  expect(headers['x-powered-by']).toBeUndefined();
});
