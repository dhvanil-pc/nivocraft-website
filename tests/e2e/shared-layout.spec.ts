import { expect, test } from '@playwright/test';

test('the industries page pairs each med spa problem with what we do', async ({ page }) => {
  await page.goto('/industries/');
  const problems = page.locator('#problems');
  await expect(problems.getByRole('listitem')).toHaveCount(4);
  await expect(problems.getByRole('heading', { name: 'After-hours inquiries' })).toBeVisible();
  await expect(problems.getByRole('link', { name: 'Book a Discovery Call' })).toBeVisible();
});

test('related page cards and comparison rows are raised', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/services/ai-automation/');
  await expect(page.locator('#related a').first()).not.toHaveCSS('box-shadow', 'none');
  await page.goto('/services/');
  await expect(page.locator('tbody tr').first()).not.toHaveCSS('box-shadow', 'none');
});

test('printing shows sections that have not been scrolled to', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('[data-state="pending"]').first()).toBeAttached();
  await page.emulateMedia({ media: 'print' });
  for (const element of await page.locator('[data-state="pending"]').all()) {
    await expect(element).toHaveCSS('opacity', '1');
  }
});
