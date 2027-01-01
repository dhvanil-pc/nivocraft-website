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
  await owner.click();
  await expect(owner).toHaveAttribute('aria-selected', 'true');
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
