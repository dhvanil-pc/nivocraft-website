import { expect, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

/** The redesigned header, used on every page except Med Spas (see med-spas-header.spec.ts). */
test.describe('desktop header', () => {
  test.skip(({ isMobile }) => isMobile, 'Large screens only.');

  test('Services and Industries menus open on hover and on keyboard focus', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'Services' }).hover();
    for (const name of ['AI Automation', 'Website Development', 'AI Consulting']) {
      await expect(nav.getByRole('link', { name: new RegExp(`^${name}`) })).toBeVisible();
    }
    await page.mouse.move(5, 700);
    await nav.getByRole('link', { name: 'Industries' }).focus();
    await expect(nav.getByRole('link', { name: /^HVAC Companies/ })).toBeVisible();
  });

  test('menu links lead to their pages', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'Services' }).hover();
    await nav.getByRole('link', { name: /^AI Consulting/ }).click();
    await expect(page).toHaveURL(/\/services\/ai-consulting\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Know where AI fits');
  });

  test('the header booking button opens the calendar link', async ({ page }) => {
    await page.goto('/about/');
    const cta = page.locator('header').getByRole('link', { name: 'Book a Discovery Call' });
    await expect(cta).toHaveAttribute('href', BOOKING_URL);
    await expect(cta).toHaveAttribute('data-booking', '');
  });

  test('the skip link moves focus to the content', async ({ page }) => {
    await page.goto('/about/');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'Small screens only.');

  test('opens, lists every page, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Menu' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = page.locator('#mobile-menu');
    for (const name of [
      'AI Automation',
      'Website Development',
      'AI Consulting',
      'Med Spas',
      'About',
    ]) {
      await expect(menu.getByRole('link', { name, exact: true })).toBeVisible();
    }
    await expect(menu.getByRole('link', { name: 'Book a Discovery Call' })).toHaveAttribute(
      'href',
      BOOKING_URL,
    );
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
  });

  test('choosing a link closes the menu and frees the page scroll', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#mobile-menu').getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(page.locator('#mobile-menu')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  });

  test('menu targets are at least 44px tall', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    for (const target of await page.locator('#mobile-menu a').all()) {
      expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test('the footer lists every main page and shows the current year', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  for (const [name, href] of [
    ['AI Automation', '/services/ai-automation/'],
    ['Website Development', '/services/website-development/'],
    ['AI Consulting', '/services/ai-consulting/'],
    ['All services', '/services/'],
    ['Med Spas', '/industries/med-spas/'],
    ['HVAC Companies', '/industries/hvac/'],
    ['About', '/about/'],
    ['Case Studies', '/case-studies/'],
    ['Contact', '/contact/'],
    ['Book a Discovery Call', BOOKING_URL],
  ] as const) {
    await expect(footer.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await expect(footer.getByText(`© ${new Date().getFullYear()} NivoCraft`)).toBeVisible();
});

test('a service offering link from the old menus lands on its section', async ({ page }) => {
  await page.goto('/services/ai-automation/#crm-automation');
  await expect(page.locator('#crm-automation').getByRole('heading').first()).toBeInViewport();
});
