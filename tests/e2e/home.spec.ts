import { expect, type Locator, type Page, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

const section = (page: Page, titleId: string) =>
  page.locator(`section[aria-labelledby="${titleId}"]`);

const box = async (locator: Locator) => (await locator.boundingBox())!;

/** Clicks until the page is interactive and the expected state appears. */
async function press(button: Locator, attribute = 'aria-pressed') {
  await expect(async () => {
    await button.click();
    await expect(button).toHaveAttribute(attribute, 'true', { timeout: 500 });
  }).toPass();
}

test('the hero states the offer, with one discovery call button and a real website', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Websites that bring in inquiries. AI automation that answers them.',
  );
  const hero = section(page, 'home-title');
  await expect(hero.getByRole('link', { name: 'Book a Discovery Call' })).toHaveAttribute(
    'href',
    BOOKING_URL,
  );
  await expect(hero.getByRole('link', { name: 'See Our Work' })).toHaveAttribute('href', '#work');
  await expect(hero.getByRole('img')).toHaveCount(2);
  for (const image of await hero.getByRole('img').all()) {
    await expect(image).toBeVisible();
    await expect(image).not.toHaveAttribute('src', /admin/);
  }
});

test('the sections run from problem to conversion', async ({ page }) => {
  await page.goto('/');
  const order = await page
    .locator('main section[aria-labelledby]')
    .evaluateAll((sections) => sections.map((item) => item.getAttribute('aria-labelledby')));
  expect(order.slice(0, 9)).toEqual([
    'home-title',
    'problems-title',
    'services-title',
    'enquiry-demo-title',
    'work-title',
    'med-spa-title',
    'why-title',
    'process-title',
    'founder-title',
  ]);
  await expect(page.locator('#faq')).toBeVisible();
});

test('the hero is two columns on desktop and stacked on phones', async ({ page }) => {
  const hero = section(page, 'home-title');
  const title = hero.getByRole('heading', { level: 1 });
  const cta = hero.getByRole('link', { name: 'Book a Discovery Call' });
  const visual = hero.locator('figure');

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const [titleBox, visualBox, ctaBox] = [await box(title), await box(visual), await box(cta)];
  expect(visualBox.x).toBeGreaterThan(titleBox.x + titleBox.width);
  expect(ctaBox.y + ctaBox.height).toBeLessThan(800);
  expect(titleBox.y).toBeGreaterThan((await box(page.locator('header nav'))).height);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(async () => {
    const button = await box(cta);
    expect((await box(visual)).y).toBeGreaterThan(button.y + button.height);
  }).toPass();
});

test('nothing on the page scrolls sideways', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 360, 390, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
  }
});

test('choosing a problem shows its example log', async ({ page }) => {
  await page.goto('/');
  const problems = section(page, 'problems-title');
  const buttons = problems.getByRole('button');
  await expect(buttons).toHaveCount(5);
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'true');
  await expect(problems.getByRole('list')).toHaveCount(1);
  await expect(problems.getByText('Tab closed. No call, no form.')).toBeVisible();

  await press(problems.getByRole('button', { name: 'After-hours inquiries wait until morning' }));
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'false');
  await expect(problems.getByText('First reply goes out, 13 hours later')).toBeVisible();
  await expect(problems.getByText('Tab closed. No call, no form.')).toBeHidden();
});

test('services, med spas and the founder link onwards', async ({ page }) => {
  await page.goto('/');
  await expect(section(page, 'services-title').getByRole('heading', { level: 3 })).toHaveText([
    'AI Automation',
    'Website Development',
    'AI Consulting',
  ]);
  for (const [name, href] of [
    ['Explore AI automation', '/services/ai-automation/'],
    ['Explore website development', '/services/website-development/'],
    ['Explore AI consulting', '/services/ai-consulting/'],
    ['See how it works for med spas', '/industries/med-spas/'],
    ['More about NivoCraft', '/about/'],
  ] as const) {
    await expect(page.locator('main').getByRole('link', { name })).toHaveAttribute('href', href);
  }
  await expect(
    section(page, 'founder-title').getByRole('link', { name: 'Email me directly' }),
  ).toHaveAttribute('href', /^mailto:/);
});

test('the enquiry example moves only when asked', async ({ page }) => {
  await page.goto('/');
  const demo = section(page, 'enquiry-demo-title');
  const steps = demo.getByRole('list', { name: 'Steps in the example' }).getByRole('button');
  await expect(steps).toHaveCount(6);
  await expect(steps.first()).toHaveAttribute('aria-pressed', 'true');

  await press(steps.last());
  await expect(steps.first()).toHaveAttribute('aria-pressed', 'false');
  // The preview's text, not the step title, which is repeated only on small screens.
  await expect(demo.getByText('Scheduled for Friday, 10:00 AM')).toBeVisible();
  await expect(demo.getByText('By morning, Maya has a time on the calendar')).toBeVisible();

  await demo.getByRole('button', { name: 'Previous' }).click();
  await expect(steps.nth(4)).toHaveAttribute('aria-pressed', 'true');
  await demo.getByRole('button', { name: 'Next' }).click();
  await expect(steps.last()).toHaveAttribute('aria-pressed', 'true');
});

test('project tabs follow the arrow keys and the screenshot enlarges', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('#work');
  const website = work.getByRole('tab', { name: 'Website' });
  const admin = work.getByRole('tab', { name: 'Admin panel' });
  await press(admin, 'aria-selected');
  await press(website, 'aria-selected');

  await website.focus();
  await page.keyboard.press('ArrowRight');
  await expect(admin).toBeFocused();
  await expect(admin).toHaveAttribute('aria-selected', 'true');
  await expect(work.getByRole('tabpanel')).toContainText('opens on pending inquiries');
  await page.keyboard.press('End');
  await expect(work.getByRole('tab', { name: 'Inquiry management' })).toBeFocused();

  const enlarge = work.getByRole('button', { name: 'Enlarge screenshot' });
  await enlarge.click();
  const dialog = page.getByRole('dialog', { name: 'Enlarge screenshot: Inquiry management' });
  await expect(dialog.getByRole('img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(enlarge).toBeFocused();

  await expect(work.getByRole('link', { name: 'View Full Case Study' })).toHaveAttribute(
    'href',
    '/case-studies/shubh-global-trade/',
  );
});

test.describe('without scripts', () => {
  test.use({ javaScriptEnabled: false });

  test('every problem and its log can be read', async ({ page }) => {
    await page.goto('/');
    const problems = section(page, 'problems-title');
    await expect(problems.getByRole('list')).toHaveCount(5);
    await expect(problems.getByText('Tab closed. No call, no form.')).toBeVisible();
    await expect(problems.getByText('Follow-up: none. The lead is forgotten.')).toBeVisible();
  });
});
