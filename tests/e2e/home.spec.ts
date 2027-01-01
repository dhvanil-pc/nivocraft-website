import { expect, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

test('the home page leads with the work and one discovery call button', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Websites and AI automation for service businesses',
  );
  const hero = page.locator('section[aria-labelledby="home-title"]');
  await expect(hero.getByRole('link', { name: 'Book a Discovery Call' })).toHaveAttribute(
    'href',
    BOOKING_URL,
  );
  await expect(hero.getByRole('link', { name: 'See our work' })).toHaveAttribute('href', '#work');
  await expect(hero.getByText('Admin panel we built for a client. Sample data.')).toBeVisible();
  await expect(page.locator('#services h3')).toHaveCount(3);
  await expect(
    page.locator('#work').getByRole('link', { name: 'Read the case study' }),
  ).toHaveAttribute('href', '/case-studies/shubh-global-trade/');
});

test('the enquiry example changes step only when asked', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('section[aria-labelledby="enquiry-demo-title"]');
  const buttons = demo.getByRole('group', { name: 'Steps in the example' }).getByRole('button');
  await expect(buttons).toHaveCount(5);
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'true');
  await expect(demo.getByRole('heading', { name: 'Reminder sent' })).toBeHidden();

  // The click is retried until the page is interactive.
  await expect(async () => {
    await buttons.last().click();
    await expect(buttons.last()).toHaveAttribute('aria-pressed', 'true', { timeout: 500 });
  }).toPass();
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'false');
  await expect(demo.getByRole('heading', { name: 'Reminder sent' })).toBeVisible();
});

test.describe('without scripts', () => {
  test.use({ javaScriptEnabled: false });

  test('every step of the enquiry example is listed', async ({ page }) => {
    await page.goto('/');
    const demo = page.locator('section[aria-labelledby="enquiry-demo-title"]');
    await expect(demo.getByRole('button')).toHaveCount(0);
    await expect(demo.getByRole('listitem')).toHaveCount(5);
    for (const item of await demo.getByRole('listitem').all()) await expect(item).toBeVisible();
  });
});
