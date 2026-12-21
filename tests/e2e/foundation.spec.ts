import { expect, test } from '@playwright/test';

test.describe('foundation', () => {
  test('home page renders with a single h1 and correct language', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  });

  test('unknown routes return the custom 404 page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('find that page');
  });

  test('home page has no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});

test.describe('seo infrastructure', () => {
  test('non-production builds block indexing', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain('Disallow: /');
    const home = await request.get('/');
    expect(home.headers()['x-robots-tag']).toContain('noindex');
  });

  test('sitemap is valid XML', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain('<urlset');
  });

  test('the home page emits Organization, WebSite, Service and Person JSON-LD', async ({
    page,
  }) => {
    await page.goto('/');
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((scripts) => scripts.map((script) => script.textContent ?? '[]'));
    const types = blocks.flatMap((json) =>
      (JSON.parse(json) as { '@type': string }[]).map((item) => item['@type']),
    );
    expect(types.sort()).toEqual(['Organization', 'Person', 'Service', 'WebSite']);
  });
});
