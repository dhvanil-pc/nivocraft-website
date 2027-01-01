import { expect, test } from '@playwright/test';

import { BOOKING_URL } from './routes';

const PAGE = '/industries/med-spas/';

test.describe('strategy call close', () => {
  test('offers the booking button, email and the connected tools in a sentence', async ({
    page,
  }) => {
    await page.goto(PAGE);
    const section = page.locator('#book-call');
    await expect(section.getByRole('link', { name: 'Book a Free Strategy Call' })).toHaveAttribute(
      'href',
      BOOKING_URL,
    );
    await expect(section.getByRole('link', { name: 'hello@nivocraft.com' })).toHaveAttribute(
      'href',
      'mailto:hello@nivocraft.com',
    );
    await expect(section).toContainText(
      'NivoCraft connects Instagram messages, your calendar, SMS and your CRM where supported.',
    );
    await expect(section.locator('img')).toHaveCount(0);
  });
});
