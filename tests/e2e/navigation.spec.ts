import { expect, test } from '@playwright/test';

import { BOOKING_URL, PAGES } from './routes';

/** Every page shares one header and footer. Menu behavior is tested in med-spas-header.spec.ts. */
const CTA = 'Book a Discovery Call';
const MED_SPAS_CTA = 'Book a Free Strategy Call';

test('every page has the same header and footer, with its own booking label', async ({
  request,
}) => {
  const frames = new Set<string>();
  for (const path of PAGES) {
    const html = await (await request.get(path)).text();
    const label = path === '/industries/med-spas/' ? MED_SPAS_CTA : CTA;
    const other = label === CTA ? MED_SPAS_CTA : CTA;
    for (const part of ['header', 'footer']) {
      const markup = new RegExp(`<${part}[ >].*?</${part}>`, 's').exec(html)![0];
      expect(markup, `${part} on ${path}`).toContain(label);
      expect(markup, `${part} on ${path}`).not.toContain(other);
    }
    // The current page is marked and the footer's edge follows the last section, so compare links.
    const footer = /<footer.*?<\/footer>/s.exec(html)![0];
    frames.add([...footer.matchAll(/href="([^"]*)"/g)].map(([, href]) => href).join(' '));
  }
  expect(frames.size).toBe(1);
});

test('the skip link moves focus to the content', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Keyboard users are on large screens.');
  await page.goto('/about/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test.describe('desktop header', () => {
  test.skip(({ isMobile }) => isMobile, 'Large screens only.');

  test('menu links lead to their pages', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Services' }).click();
    await page
      .locator('#menu-services')
      .getByRole('link', { name: 'AI Consulting', exact: true })
      .click();
    await expect(page).toHaveURL(/\/services\/ai-consulting\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Know where AI fits');
  });

  test('the header booking button opens the calendar link', async ({ page }) => {
    await page.goto('/about/');
    const cta = page.locator('header').getByRole('link', { name: CTA });
    await expect(cta).toHaveAttribute('href', BOOKING_URL);
    await expect(cta).toHaveAttribute('data-booking', '');
  });

  test('the side list on a service page marks the offering being read', async ({ page }) => {
    await page.goto('/services/ai-automation/#crm-automation');
    const index = page.getByRole('navigation', { name: 'What we automate' });
    await expect(index.getByRole('link', { name: 'CRM automation' })).toHaveAttribute(
      'aria-current',
      'location',
    );
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'Small screens only.');

  test('opens, offers the discovery call, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#site-menu');
    await expect(menu.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(menu.getByRole('link', { name: CTA })).toHaveAttribute('href', BOOKING_URL);
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });
});

test('comparison tables stay readable at phone and desktop widths', async ({ page }) => {
  for (const path of ['/services/', '/services/ai-consulting/']) {
    await page.goto(path);
    const table = page.getByRole('table').last();
    await expect(table.getByRole('columnheader')).toHaveCount(3);
    await expect(table.getByRole('rowheader').first()).toBeVisible();
  }
});
