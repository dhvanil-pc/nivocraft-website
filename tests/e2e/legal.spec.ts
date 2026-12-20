import { expect, test } from '@playwright/test';

test.describe('legal pages', () => {
  for (const title of ['Privacy Policy', 'Terms of Service', 'Cookie Policy']) {
    test(`${title} opens from the footer and stays out of search`, async ({ page }) => {
      await page.goto('/');
      await page.locator('footer').getByRole('link', { name: title }).click();
      await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
      await expect(page).toHaveTitle(`${title} | NivoCraft`);

      const navBottom = await page
        .getByRole('navigation', { name: 'Main' })
        .evaluate((element) => element.getBoundingClientRect().bottom);
      const heading = page.getByRole('heading', { level: 1, name: title });
      await expect
        .poll(async () => (await heading.boundingBox())!.y)
        .toBeGreaterThanOrEqual(navBottom);

      // Read from the server response, which is what search engines receive.
      const html = await (await page.request.get(page.url())).text();
      expect(html).toMatch(/<meta name="robots" content="noindex/);
    });
  }

  test('footer section links return to the home page', async ({ page }) => {
    await page.goto('/privacy-policy');
    await page.locator('footer').getByRole('link', { name: 'Lead follow-up' }).click();
    await expect(page).toHaveURL(/\/#solution-lead-follow-up$/);
    await expect(page.getByRole('tab', { name: 'Lead follow-up' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });
});
