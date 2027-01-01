import { expect, test } from '@playwright/test';

const LIST = '/case-studies/';
const STUDY = '/case-studies/shubh-global-trade/';

test.describe('case studies listing', () => {
  test('features the published project with its facts and no drafts', async ({ page }) => {
    await page.goto(LIST);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('What we have built');
    const project = page.locator('main article');
    await expect(project).toHaveCount(1);
    await expect(project.getByRole('heading', { level: 2 })).toContainText('Shubh Global Trade');
    await expect(project.locator('dt')).toHaveText(['Client', 'Industry', 'Services', 'Built']);
    await project.getByRole('link', { name: 'Read the case study' }).click();
    await expect(page).toHaveURL(new RegExp(`${STUDY}$`));
  });
});

test.describe('case study', () => {
  test('tells the story in order, with one h1', async ({ page }) => {
    await page.goto(STUDY);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('article h2')).toHaveText([
      'Overview',
      'What had to be solved',
      'What we built',
      'How it was done',
      'Services used',
    ]);
    await expect(page.locator('#solution h3')).toHaveText([
      'Customer experience',
      'Inquiries',
      'Admin panel',
    ]);
  });

  test('each solved problem links to the part that answers it', async ({ page }) => {
    await page.goto(STUDY);
    const links = page.locator('#challenges a');
    await expect(links).toHaveCount(5);
    for (const link of await links.all()) {
      const target = (await link.getAttribute('href'))!;
      await expect(page.locator(`${target} h4`)).toHaveText((await link.textContent())!);
    }
  });

  test('switches between the website and the admin panel with the keyboard', async ({ page }) => {
    await page.goto(STUDY);
    const website = page.getByRole('tab', { name: 'Website' });
    const admin = page.getByRole('tab', { name: 'Admin panel' });
    await expect(website).toHaveAttribute('aria-selected', 'true');
    await website.focus();
    await page.keyboard.press('ArrowRight');
    await expect(admin).toHaveAttribute('aria-selected', 'true');
    await expect(admin).toBeFocused();
    await expect(page.getByRole('tabpanel')).toHaveCount(1);
    await expect(page.getByRole('tabpanel')).toContainText('admin Dashboard');
  });

  test('every screenshot has a caption and a full-size link to its file', async ({
    page,
    request,
  }) => {
    await page.goto(STUDY);
    const links = page.locator('article figcaption a');
    await expect(links).toHaveCount(
      await page
        .locator('article figure')
        .filter({ has: page.locator('> figcaption') })
        .count(),
    );
    const href = (await links.first().getAttribute('href'))!;
    expect((await request.get(href)).headers()['content-type']).toContain('image/');
  });

  test('names the same services as the listing', async ({ page }) => {
    const services = () =>
      page.locator('dt', { hasText: 'Services' }).locator('xpath=following-sibling::dd[1]');
    await page.goto(LIST);
    const listed = await services().textContent();
    await page.goto(STUDY);
    await expect(services()).toHaveText(listed!);
  });

  test('phones get the steps closed', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Large screens list the steps open.');
    await page.goto(STUDY);
    const first = page.locator('#implementation details').first();
    await expect(first).not.toHaveAttribute('open');
    await first.locator('summary').click();
    await expect(first.locator('p')).toBeVisible();
  });

  test('both views are readable without JavaScript', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto(STUDY);
    await expect(page.getByRole('tab')).toHaveCount(0);
    for (const name of ['home page', 'admin Dashboard']) {
      await expect(
        page
          .locator('section[aria-label="Screens from the finished work"] figcaption')
          .filter({ hasText: name }),
      ).toBeVisible();
    }
    await context.close();
  });

  test('does not overflow a 320px screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const path of [LIST, STUDY, '/industries/med-spas/']) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});
