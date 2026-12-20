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

  test('root layout emits Organization and WebSite JSON-LD', async ({ page }) => {
    await page.goto('/');
    const json = await page.locator('script[type="application/ld+json"]').first().textContent();
    const data = JSON.parse(json ?? '[]') as { '@type': string }[];
    expect(data.map((item) => item['@type'])).toEqual(['Organization', 'WebSite']);
  });
});
