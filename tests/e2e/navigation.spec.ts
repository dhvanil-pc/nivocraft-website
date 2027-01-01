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

  test('the group bar on the automation page marks the group being read', async ({ page }) => {
    await page.goto('/services/ai-automation/#crm-automation');
    const groups = page.getByRole('navigation', { name: 'What we automate' });
    await expect(groups.getByRole('link', { name: 'Keep records' })).toHaveAttribute(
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

test('the services page compares the three services on the same four points', async ({ page }) => {
  await page.goto('/services/');
  for (const [name, id] of [
    ['AI Automation', 'ai-automation'],
    ['Website Development', 'website-development'],
    ['AI Consulting', 'ai-consulting'],
  ] as const) {
    const column = page.locator(`#${id}`);
    await expect(column.getByRole('heading', { level: 2, name })).toBeVisible();
    await expect(column.locator('dt')).toHaveText([
      'Start here if',
      'You receive',
      'Your time',
      'Afterwards',
    ]);
    await expect(column.getByRole('link', { name: `${name} in detail` })).toHaveAttribute(
      'href',
      `/services/${id}/`,
    );
  }
});

test('each comparison label lines up with its values on wide screens', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Phones stack each service with its own labels.');
  for (const width of [900, 1200, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/services/');
    const top = (selector: string) =>
      page.locator(selector).evaluate((element) => element.getBoundingClientRect().top);
    for (const [index, term] of [
      'Start here if',
      'You receive',
      'Your time',
      'Afterwards',
    ].entries()) {
      const label = page.locator('#service-list [aria-hidden="true"] > span').nth(index);
      await expect(label).toHaveText(term);
      const labelTop = await label.evaluate((element) => element.getBoundingClientRect().top);
      for (const id of ['ai-automation', 'website-development', 'ai-consulting']) {
        const valueTop = await top(`#${id} dl > div:nth-child(${index + 1})`);
        expect(Math.abs(valueTop - labelTop), `${term}, ${id}, ${width}px`).toBeLessThan(1);
      }
    }
  }
});

test('AI Consulting shows a labelled sample and four engagements with their anchors', async ({
  page,
}) => {
  await page.goto('/services/ai-consulting/');
  await expect(page.getByRole('article', { name: 'AI opportunity review' })).toContainText(
    'Sample, fictional business',
  );
  for (const id of ['opportunity-review', 'roadmap', 'second-opinion', 'team-session']) {
    await expect(page.locator(`#${id}`).getByRole('heading', { level: 3 })).toBeVisible();
  }
  await expect(page.locator('#opportunity-review')).toContainText('Best first step');
  const sample = page.getByRole('article', { name: 'AI opportunity review' });
  await expect(sample.getByRole('heading', { name: 'Risks and limits' })).toBeHidden();
  await sample.getByText('See the full sample').click();
  await expect(sample.getByRole('heading', { name: 'Risks and limits' })).toBeVisible();
});
