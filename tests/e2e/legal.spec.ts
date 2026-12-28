import { expect, test } from '@playwright/test';

import { LEGAL_PAGES } from './routes';

test.describe('legal pages', () => {
  for (const [path, title] of Object.entries(LEGAL_PAGES)) {
    test(`${title} is readable and stays out of search`, async ({ page }) => {
      await page.goto(path);
      const heading = page.getByRole('heading', { level: 1, name: title });
      await expect(heading).toBeVisible();
      await expect(page).toHaveTitle(`${title} | NivoCraft`);

      const navBottom = await page
        .getByRole('navigation', { name: 'Main' })
        .evaluate((element) => element.getBoundingClientRect().bottom);
      expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(navBottom);

      // Read from the server response, which is what search engines receive.
      const html = await (await page.request.get(path)).text();
      expect(html).toMatch(/<meta name="robots" content="noindex/);
    });
  }

  test('the footer links to privacy and terms, and privacy links to cookies', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer.getByRole('link', { name: 'Terms & Conditions' })).toHaveAttribute(
      'href',
      '/terms/',
    );
    await footer.getByRole('link', { name: 'Privacy Policy' }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
    await page.getByRole('link', { name: 'Read the cookie policy' }).click();
    await expect(page).toHaveURL(/\/cookie-policy\/$/);
  });

  for (const [from, to] of [
    ['/privacy-policy', '/privacy/'],
    ['/privacy-policy/', '/privacy/'],
    ['/terms-of-service', '/terms/'],
    ['/terms-of-service/', '/terms/'],
  ] as const) {
    test(`${from} redirects permanently to ${to}`, async ({ request }) => {
      const first = await request.get(from, { maxRedirects: 0 });
      expect(first.status()).toBe(308);
      // Next.js adds a missing slash before it applies our redirects, so this takes two steps at most.
      const last = await request.get(from, { maxRedirects: 2 });
      expect(last.status()).toBe(200);
      expect(new URL(last.url()).pathname).toBe(to);
    });
  }
});
