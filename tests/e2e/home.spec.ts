import { expect, type Locator, type Page, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

const section = (page: Page, titleId: string) =>
  page.locator(`section[aria-labelledby="${titleId}"]`);

/** Clicks until the page is interactive and the tab reports itself selected. */
async function select(tab: Locator) {
  await expect(async () => {
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true', { timeout: 500 });
  }).toPass();
}

test('the sections run in order', async ({ page }) => {
  await page.goto('/');
  const order = await page
    .locator('main section[aria-labelledby]')
    .evaluateAll((sections) => sections.map((item) => item.getAttribute('aria-labelledby')));
  expect(order).toEqual([
    'home-title',
    'facts-title',
    'day-title',
    'automation-title',
    'blueprint-title',
    'website-title',
    'work-title',
    'consulting-title',
    'med-spa-title',
    'process-title',
    'why-title',
    'faq-title',
    'final-cta-title',
  ]);
});

test('the hero shows labelled examples and no client', async ({ page }) => {
  await page.goto('/');
  const hero = section(page, 'home-title');
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText(
    'Websites, web apps and automation for busy service businesses',
  );
  await expect(hero.getByText('Example website')).toBeVisible();
  await expect(hero.getByText('Example automation')).toBeVisible();
  await expect(hero).not.toContainText(/shubh/i);
  expect(await hero.innerHTML()).not.toMatch(/shubh/i);
  await expect(hero.getByRole('img')).toHaveCount(0);
  await expect(hero.getByRole('link', { name: 'See our client work' })).toHaveAttribute(
    'href',
    '#work',
  );
});

test('the client appears only inside the case study', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#work').getByRole('heading', { level: 3 })).toHaveText('Case study');
  const outside = await page.locator('main').evaluate((main) => {
    const copy = main.cloneNode(true) as HTMLElement;
    copy.querySelector('#work')?.remove();
    return copy.innerHTML;
  });
  expect(outside).not.toMatch(/shubh/i);
});

test('the day rail has four moments and the process six steps', async ({ page }) => {
  await page.goto('/');
  await expect(section(page, 'day-title').locator('[data-rail-item]')).toHaveCount(4);
  await expect(section(page, 'process-title').getByRole('heading', { level: 3 })).toHaveCount(6);
});

test('the chapters and the med spa section link onwards', async ({ page }) => {
  await page.goto('/');
  for (const [titleId, name, href] of [
    ['automation-title', 'Explore AI automation', '/services/ai-automation/'],
    ['website-title', 'Explore website development', '/services/website-development/'],
    ['consulting-title', 'Explore AI consulting', '/services/ai-consulting/'],
    ['med-spa-title', 'See how it works for med spas', '/industries/med-spas/'],
    ['why-title', 'More about NivoCraft', '/about/'],
    ['work-title', 'Read the Shubh Global Trade case study', '/case-studies/shubh-global-trade/'],
  ] as const) {
    await expect(section(page, titleId).getByRole('link', { name })).toHaveAttribute('href', href);
  }
});

test('case study tabs switch and the screenshot enlarges', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('#work');
  const website = work.getByRole('tab', { name: 'Website' });
  const admin = work.getByRole('tab', { name: 'Admin panel' });
  await select(admin);
  await expect(work.getByRole('tabpanel')).toContainText('opens on pending inquiries');
  await select(website);
  await website.focus();
  await page.keyboard.press('End');
  await expect(work.getByRole('tab', { name: 'Inquiries' })).toBeFocused();
  await expect(work.getByRole('tabpanel')).toContainText('follow-up date');

  const enlarge = work.getByRole('tabpanel').getByRole('button', { name: 'Enlarge screenshot' });
  await enlarge.click();
  const dialog = page.getByRole('dialog', { name: /One inquiry opened/ });
  await expect(dialog.getByRole('img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(enlarge).toBeFocused();
});

test('the FAQ opens and the discovery call goes to the booking page', async ({ page }) => {
  await page.goto('/');
  const question = page.locator('#faq details').nth(1);
  await question.locator('summary').click();
  await expect(question).toHaveAttribute('open', '');
  for (const titleId of ['home-title', 'final-cta-title']) {
    await expect(
      section(page, titleId).getByRole('link', { name: 'Book a Discovery Call' }),
    ).toHaveAttribute('href', BOOKING_URL);
  }
});

test('nothing on the page scrolls sideways', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
  }
});

test.describe('without scripts', () => {
  test.use({ javaScriptEnabled: false });

  test('every case study screen can be read', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#work figure')).toHaveCount(3);
    for (const figure of await page.locator('#work figure').all()) {
      await expect(figure).toBeVisible();
    }
  });
});

test('the automation rows are disclosures on phones', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Large screens show every row as a table.');
  await page.goto('/');
  const rows = section(page, 'automation-title').locator('details');
  await expect(rows).toHaveCount(3);
  await expect(rows.first()).toHaveAttribute('open', '');
  await expect(rows.nth(1).locator('dl')).toBeHidden();
  await rows.nth(1).locator('summary').click();
  await expect(rows.nth(1).locator('dl')).toBeVisible();
});
