import { expect, test } from '@playwright/test';

const AUTOMATION = '/services/ai-automation/';
const WEBSITES = '/services/website-development/';

test('every offering keeps its anchor and a heading', async ({ page }) => {
  const pages = {
    [AUTOMATION]: [
      'ai-receptionist',
      'ai-chatbots',
      'appointment-automation',
      'lead-follow-up',
      'customer-reactivation',
      'crm-automation',
      'workflow-automation',
    ],
    [WEBSITES]: [
      'business-websites',
      'landing-pages',
      'custom-web-applications',
      'website-redesign',
      'website-audit',
      'speed-optimization',
      'website-maintenance',
    ],
  };
  for (const [path, ids] of Object.entries(pages)) {
    await page.goto(path);
    for (const id of ids) {
      await expect(page.locator(`#${id}`).getByRole('heading').first(), id).toBeVisible();
    }
  }
});

test('phones fold offering details, and a hash link opens its target', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${AUTOMATION}#crm-automation`);
  await expect(page.locator('#ai-receptionist details')).toHaveAttribute('open');
  await expect(page.locator('#ai-chatbots details')).not.toHaveAttribute('open');
  await expect(page.locator('#crm-automation details')).toHaveAttribute('open');
  await expect(page.locator('#crm-automation')).toBeInViewport();

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#ai-chatbots details')).toHaveAttribute('open');
});

test('the automation examples are labelled as sample data', async ({ page }) => {
  await page.goto(AUTOMATION);
  await expect(page.getByRole('heading', { name: 'Last night’s inquiries' })).toBeVisible();
  await expect(page.getByText('Example with sample data').first()).toBeVisible();
});

test('the group bar starts on the first group', async ({ page }) => {
  await page.goto(AUTOMATION);
  const groups = page.getByRole('navigation', { name: 'What we automate' });
  await groups.scrollIntoViewIfNeeded();
  await expect(groups.getByRole('link', { name: 'Answer' })).toHaveAttribute(
    'aria-current',
    'location',
  );
});

test('the site and admin tabs switch by click and arrow keys', async ({ page }) => {
  await page.goto(WEBSITES);
  const customers = page.getByRole('tab', { name: 'What customers see' });
  const owner = page.getByRole('tab', { name: 'What the owner edits' });
  await expect(customers).toHaveAttribute('aria-selected', 'true');
  // Retry the click until the tabs have hydrated; the dev server can be slow to attach handlers.
  await expect(async () => {
    await owner.click();
    await expect(owner).toHaveAttribute('aria-selected', 'true', { timeout: 1000 });
  }).toPass();
  await expect(page.getByRole('tabpanel')).toContainText('sample data');
  await owner.press('ArrowRight');
  await expect(customers).toBeFocused();
  await expect(customers).toHaveAttribute('aria-selected', 'true');
});

test.describe('without scripts', () => {
  test.use({ javaScriptEnabled: false });

  test('both sides of the client site are shown', async ({ page }) => {
    await page.goto(WEBSITES);
    await expect(page.getByRole('tabpanel')).toHaveCount(2);
  });
});

test('client work appears only inside a section labelled as the case study', async ({ page }) => {
  for (const path of [AUTOMATION, WEBSITES]) {
    await page.goto(path);
    await expect(page.locator('#case-study')).toContainText('Case study');
    const outside = await page
      .locator('main img')
      .evaluateAll(
        (images) =>
          images.filter(
            (image) =>
              image.getAttribute('src')?.includes('shubh') && !image.closest('#case-study'),
          ).length,
      );
    expect(outside, path).toBe(0);
  }
});

test('each service page has one h1, one night band and no sideways scroll', async ({ page }) => {
  for (const path of ['/services/', AUTOMATION, WEBSITES, '/services/ai-consulting/']) {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('main > section.on-night'), path).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
    const levels = await page
      .locator('main :is(h1, h2, h3, h4)')
      .evaluateAll((headings) => headings.map((heading) => Number(heading.tagName[1])));
    for (const [index, level] of levels.entries()) {
      expect(level - (levels[index - 1] ?? 0), `${path} heading ${index}`).toBeLessThanOrEqual(1);
    }
  }
});
