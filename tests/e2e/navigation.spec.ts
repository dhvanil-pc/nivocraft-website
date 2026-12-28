import { expect, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

test.describe('desktop menus', () => {
  test.skip(({ isMobile }) => isMobile, 'Large screens only.');

  test('Services opens with the keyboard, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Services' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');

    const menu = page.locator('#menu-services');
    await expect(menu.getByRole('link')).toHaveCount(17);
    await page.keyboard.press('Tab');
    await expect(menu.getByRole('link', { name: 'AI & Automation' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeHidden();
  });

  test('closed menus are skipped by the keyboard, and leaving a menu closes it', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Services' }).focus();
    await page.keyboard.press('Tab');
    const industries = page.getByRole('button', { name: 'Industries' });
    await expect(industries).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#menu-industries')).toBeVisible();
    for (let press = 0; press < 4; press += 1) await page.keyboard.press('Tab');
    await expect(
      page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Case Studies' }),
    ).toBeFocused();
    await expect(page.locator('#menu-industries')).toBeHidden();
  });

  test('a mouse opens a menu by pointing, and a click elsewhere closes it', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Services' }).hover();
    await expect(page.locator('#menu-services')).toBeVisible();
    await page.getByRole('button', { name: 'Services' }).click();
    await expect(page.locator('#menu-services')).toBeVisible();
    await page.mouse.click(5, 700);
    await expect(page.locator('#menu-services')).toBeHidden();
  });

  test('a service link opens its section below the header', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Services' }).click();
    await page.locator('#menu-services').getByRole('link', { name: 'CRM Automation' }).click();
    await expect(page).toHaveURL(/\/services\/ai-automation\/#crm-automation$/);
    await expect(page.locator('#menu-services')).toBeHidden();
    const heading = page.locator('#crm-automation').getByRole('heading').first();
    await expect(heading).toBeInViewport();
    await expect.poll(async () => (await heading.boundingBox())!.y).toBeGreaterThan(60);
  });

  test('the current area is marked', async ({ page }) => {
    await page.goto('/industries/hvac/');
    await expect(page.getByRole('button', { name: 'Industries' })).toHaveAttribute(
      'data-active',
      'true',
    );
    await expect(page.getByRole('button', { name: 'Services' })).not.toHaveAttribute('data-active');
    await page.getByRole('button', { name: 'Industries' }).click();
    await expect(
      page.locator('#menu-industries').getByRole('link', { name: 'HVAC' }),
    ).toHaveAttribute('aria-current', 'page');
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'Small screens only.');

  test('opens, closes on Escape and returns focus to the trigger', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#site-menu');
    await expect(menu.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(menu.getByRole('link', { name: 'Book a Free Strategy Call' })).toHaveAttribute(
      'href',
      BOOKING_URL,
    );
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('focus starts in the menu and cannot reach the page behind it', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.locator('#site-menu summary').first()).toBeFocused();
    await expect(page.locator('main')).toHaveJSProperty('inert', true);
    await page.keyboard.press('Escape');
    await expect(page.locator('main')).toHaveJSProperty('inert', false);
  });

  test('the browser Back button closes the menu and frees the page', async ({ page }) => {
    await page.goto('/');
    await page.locator('footer').getByRole('link', { name: 'About Us' }).click();
    await expect(page).toHaveURL(/\/about\/$/);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.goBack();
    await expect(page).toHaveURL(/:\d+\/$/);
    await expect(page.locator('#site-menu')).toHaveCount(0);
    await expect(page.locator('main')).toHaveJSProperty('inert', false);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  });

  test('a short booking button follows the scroll', async ({ page }) => {
    await page.goto('/services/');
    const button = page.getByRole('link', { name: 'Book a Call' });
    await expect(button).toHaveCount(0);
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await expect(button).toBeInViewport();
    await expect(button).toHaveAttribute('href', BOOKING_URL);
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  });

  test('accordions open one at a time and lead to a service', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#site-menu');
    await menu.locator('summary').filter({ hasText: 'Industries' }).click();
    await expect(menu.getByRole('link', { name: 'HVAC' })).toBeVisible();
    await menu.locator('summary').filter({ hasText: 'Services' }).click();
    await expect(menu.getByRole('link', { name: 'HVAC' })).toBeHidden();

    await menu.getByRole('link', { name: 'Website Audit' }).click();
    await expect(page).toHaveURL(/\/services\/website-development\/#website-audit$/);
    await expect(menu).toHaveCount(0);
    await expect(page.locator('#website-audit').getByRole('heading').first()).toBeInViewport();
  });

  test('menu targets are at least 44px tall', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.locator('#site-menu summary').first().click();
    for (const target of await page.locator('#site-menu a:visible, #site-menu summary').all()) {
      expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test('the skip link moves focus to the content', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Keyboard users.');
  await page.goto('/about/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('the footer groups every main page and shows the current year', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  for (const [name, href] of [
    ['AI & Automation', '/services/ai-automation/'],
    ['Website Development', '/services/website-development/'],
    ['All Services', '/services/'],
    ['Med Spas', '/industries/med-spas/'],
    ['HVAC', '/industries/hvac/'],
    ['About Us', '/about/'],
    ['Case Studies', '/case-studies/'],
    ['Contact Us', '/contact/'],
    ['Book a Free Strategy Call', BOOKING_URL],
  ] as const) {
    await expect(footer.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await expect(footer.getByText(`© ${new Date().getFullYear()} NivoCraft`)).toBeVisible();
});

test('case studies filter by service', async ({ page }) => {
  await page.goto('/case-studies/');
  const projects = page.getByRole('region', { name: 'Projects' }).getByRole('heading');
  await expect(projects).toHaveCount(2);
  const filter = page.getByRole('button', { name: 'AI & Automation' });
  await filter.click();
  await expect(filter).toHaveAttribute('aria-pressed', 'true');
  await expect(projects).toHaveCount(1);
  await expect(projects).toContainText('Lumen Aesthetics');
  await expect(page.getByText('Demonstration project').first()).toBeVisible();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(projects).toHaveCount(2);
});
