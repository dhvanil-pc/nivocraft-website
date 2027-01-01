import { expect, test } from '@playwright/test';

test('the hero follow-up card does not cover the sample form', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const send = await page.getByText('Send request').boundingBox();
  const card = await page.getByText('After they press send').boundingBox();
  expect(card!.y).toBeGreaterThan(send!.y + send!.height);
});

test('section headings sit above their content', async ({ page }) => {
  await page.goto('/');
  for (const [heading, content] of [
    ['#problems-title', '#problems ul'],
    ['#faq-title', '#faq details'],
  ] as const) {
    const title = await page.locator(heading).boundingBox();
    const body = await page.locator(content).first().boundingBox();
    expect(body!.y, heading).toBeGreaterThan(title!.y + title!.height);
  }
});

test('the problem list ends with the discovery call', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.locator('#problems').getByRole('link', { name: 'Book a Discovery Call' }),
  ).toBeVisible();
});
