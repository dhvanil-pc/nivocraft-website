import { expect, test } from '@playwright/test';

const TOOLS = ['Instagram DM', 'Calendar', 'SMS', 'Your existing CRM'];

test.describe('strategy call hub', () => {
  test('shows the four connected tools and animates only on screen', async ({ page }) => {
    await page.goto('/industries/med-spas/');
    const hub = page.locator('#book-call [data-playing]');
    await expect(hub).toHaveAttribute('data-playing', 'false');

    await hub.scrollIntoViewIfNeeded();
    await expect(hub).toHaveAttribute('data-playing', 'true');
    await expect(hub).toHaveAccessibleName(/Instagram.*calendar.*SMS.*CRM/i);
    for (const tool of TOOLS) await expect(hub.getByText(tool, { exact: true })).toBeVisible();
    for (const icon of await hub.locator('img').all()) {
      await expect(icon).toHaveJSProperty('complete', true);
      await expect(icon).not.toHaveJSProperty('naturalWidth', 0);
    }

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(hub).toHaveAttribute('data-playing', 'false');
  });

  test('stays still with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/industries/med-spas/');
    const hub = page.locator('#book-call [data-playing]');
    await hub.scrollIntoViewIfNeeded();
    await expect(hub).toHaveAttribute('data-playing', 'true');
    const running = await hub.evaluate(
      (element) => element.getAnimations({ subtree: true }).length,
    );
    expect(running).toBe(0);
  });
});
