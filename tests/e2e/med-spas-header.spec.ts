import { expect, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

/**
 * The header, footer and mobile menu that every page shares, tested on the Med Spas page, which has
 * its own booking label. See navigation.spec.ts for the other pages.
 */
const MED_SPAS = '/industries/med-spas/';
const CTA = 'Book a Free Strategy Call';

test.describe('desktop header', () => {
  test.skip(({ isMobile }) => isMobile, 'Large screens only.');

  test('the keyboard moves through the links to the booking button', async ({ page }) => {
    await page.goto(MED_SPAS);
    const header = page.locator('header');
    await header.getByRole('link', { name: 'NivoCraft home' }).focus();
    for (const name of [
      'AI Automation',
      'Websites',
      'AI Consulting',
      'Med Spas',
      'Work',
      'About',
    ]) {
      await page.keyboard.press('Tab');
      await expect(header.getByRole('link', { name, exact: true })).toBeFocused();
    }
    await page.keyboard.press('Tab');
    await expect(header.getByRole('link', { name: CTA })).toBeFocused();
    await expect(header.getByRole('link', { name: CTA })).toHaveAttribute('href', BOOKING_URL);
  });

  test('the current area is marked', async ({ page }) => {
    await page.goto(MED_SPAS);
    const nav = page.getByRole('navigation', { name: 'Main' });
    const link = nav.getByRole('link', { name: 'Med Spas', exact: true });
    await expect(link).toHaveAttribute('data-active', 'true');
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(nav.locator('[data-active]')).toHaveCount(1);
  });

  test('the header stays in view while scrolling', async ({ page }) => {
    await page.goto(MED_SPAS);
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
    await expect(page.locator('header')).toBeInViewport();
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'Small screens only.');

  test('opens, closes on Escape and returns focus to the trigger', async ({ page }) => {
    await page.goto(MED_SPAS);
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#site-menu');
    await expect(menu.getByRole('link', { name: 'About', exact: true })).toBeVisible();
    await expect(menu.getByRole('link', { name: CTA })).toHaveAttribute('href', BOOKING_URL);
    await expect(menu.getByRole('link', { name: CTA })).toBeInViewport();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('focus starts in the menu and cannot reach the page behind it', async ({ page }) => {
    await page.goto(MED_SPAS);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.locator('#site-menu a').first()).toBeFocused();
    await expect(page.locator('main')).toHaveJSProperty('inert', true);
    await page.keyboard.press('Escape');
    await expect(page.locator('main')).toHaveJSProperty('inert', false);
  });

  test('a short booking button follows the scroll', async ({ page }) => {
    await page.goto(MED_SPAS);
    const button = page.getByRole('link', { name: 'Book a Call' });
    await expect(button).toHaveCount(0);
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await expect(button).toBeInViewport();
    await expect(button).toHaveAttribute('href', BOOKING_URL);
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  });

  test('a menu link opens its page and closes the menu', async ({ page }) => {
    await page.goto(MED_SPAS);
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#site-menu');
    await menu.getByRole('link', { name: 'Websites', exact: true }).click();
    await expect(page).toHaveURL(/\/services\/website-development\/$/);
    await expect(menu).toHaveCount(0);
  });

  test('menu targets are at least 44px tall', async ({ page }) => {
    await page.goto(MED_SPAS);
    await page.getByRole('button', { name: 'Open menu' }).click();
    for (const target of await page.locator('#site-menu a').all()) {
      expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test('the footer lists every service and page', async ({ page }) => {
  await page.goto(MED_SPAS);
  const footer = page.locator('footer');
  for (const [name, href] of [
    ['AI Automation', '/services/ai-automation/'],
    ['Websites', '/services/website-development/'],
    ['AI Consulting', '/services/ai-consulting/'],
    ['All services', '/services/'],
    ['Med Spas', '/industries/med-spas/'],
    ['Work', '/case-studies/'],
    ['About', '/about/'],
    ['Contact', '/contact/'],
    ['Cookie Policy', '/cookie-policy/'],
    ['hello@nivocraft.com', 'mailto:hello@nivocraft.com'],
    [CTA, BOOKING_URL],
  ] as const) {
    await expect(footer.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
});
