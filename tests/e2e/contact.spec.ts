import { expect, test, type Page } from '@playwright/test';

import { BOOKING_URL } from './routes';

const API = '/api/contact/';

/** Nothing here reaches a real inbox: browser tests answer the request themselves. */
async function answer(page: Page, status: number, body: object, delay = 0) {
  const sent: Record<string, unknown>[] = [];
  await page.route(`**${API}`, async (route) => {
    sent.push(route.request().postDataJSON() as Record<string, unknown>);
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    await route.fulfill({ status, json: body });
  });
  return sent;
}

async function fill(page: Page) {
  await page.getByLabel('Full name').fill('Test Person');
  await page.getByLabel('Business name').fill('Example Aesthetics');
  await page.getByLabel('Business email').fill('test@example.com');
  await page.getByLabel('More than one').check();
  await page.getByRole('textbox', { name: 'Message' }).fill('This is an automated test message.');
}

const submit = (page: Page) => page.getByRole('button', { name: 'Send Message' }).click();

test.describe('contact form', () => {
  test('empty and wrong fields explain themselves and nothing is sent', async ({ page }) => {
    const sent = await answer(page, 200, { ok: true });
    await page.goto('/contact/');
    await submit(page);
    const name = page.getByLabel('Full name');
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(name).toHaveAccessibleDescription(/\w+/);

    await fill(page);
    await page.getByLabel('Business email').fill('not-an-email');
    await submit(page);
    await expect(page.getByLabel('Business email')).toBeFocused();
    await expect(page.getByLabel('Business email')).toHaveAccessibleDescription(/email/i);
    await expect(name).not.toHaveAttribute('aria-invalid');
    expect(sent).toHaveLength(0);
  });

  test('shows progress, then success only after the server confirms', async ({ page }) => {
    const sent = await answer(page, 200, { ok: true }, 600);
    await page.goto('/contact/');
    await fill(page);
    await submit(page);
    await expect(page.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    await expect(page.getByText('Your message was sent')).toBeVisible();
    await expect(page.getByRole('status')).toBeFocused();
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ service: 'both', email: 'test@example.com', companyFax: '' });
  });

  for (const [status, text] of [
    [503, 'Something went wrong'],
    [429, 'wait ten minutes'],
  ] as const) {
    test(`a ${status} answer is reported as not sent and keeps the text`, async ({ page }) => {
      await answer(page, status, { error: 'x' });
      await page.goto('/contact/');
      await fill(page);
      await submit(page);
      const alert = page.locator('form').getByRole('alert');
      await expect(alert).toContainText('Your message was not sent');
      await expect(alert).toContainText(text);
      await expect(alert.getByRole('link')).toHaveAttribute(
        'href',
        /^mailto:hello@nivocraft\.com\?.*automated%20test/,
      );
      await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue(/automated test/);
    });
  }

  test('long messages with emoji are sent', async ({ page }) => {
    const sent = await answer(page, 200, { ok: true });
    await page.goto('/contact/');
    await fill(page);
    await page.getByRole('textbox', { name: 'Message' }).fill('a' + '😀'.repeat(1400));
    await submit(page);
    await expect(page.getByText('Your message was sent')).toBeVisible();
    expect(sent).toHaveLength(1);
  });

  test('a message stopped as spam says so', async ({ page }) => {
    await answer(page, 400, { error: 'rejected' });
    await page.goto('/contact/');
    await fill(page);
    await submit(page);
    await expect(page.locator('form').getByRole('alert')).toContainText('spam filter');
  });

  test('without its script the form cannot leak details into the address', async ({ request }) => {
    const html = await (await request.get('/contact/')).text();
    expect(html).toMatch(/<form[^>]*method="post"/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*disabled/);
  });

  test('a reply that is not a confirmation is never shown as success', async ({ page }) => {
    await page.route(`**${API}`, (route) => route.fulfill({ status: 200, body: '<html></html>' }));
    await page.goto('/contact/');
    await fill(page);
    await submit(page);
    await expect(page.getByText('Your message was not sent')).toBeVisible();
  });

  test('server-side errors appear beside their fields', async ({ page }) => {
    await answer(page, 422, { error: 'validation', fields: { website: 'Check the address.' } });
    await page.goto('/contact/');
    await fill(page);
    await submit(page);
    await expect(page.getByLabel(/Website \(optional\)/)).toHaveAccessibleDescription(
      'Check the address.',
    );
  });

  test('offers the booking calendar as an alternative', async ({ page }) => {
    await page.goto('/contact/');
    await expect(
      page.locator('main').getByRole('link', { name: 'Book a Discovery Call' }),
    ).toHaveAttribute('href', BOOKING_URL);
  });
});

test.describe('contact endpoint', () => {
  test.skip(({ isMobile }) => isMobile, 'The endpoint does not depend on the device.');
  test.describe.configure({ mode: 'serial' });

  /** A new visitor each time, so a repeated run is not rate limited. */
  const address = () => `test-${Math.random().toString(36).slice(2)}`;

  const good = {
    name: 'Test Person',
    business: 'Example Aesthetics',
    email: 'test@example.com',
    website: '',
    service: 'both',
    message: 'This is an automated test message.',
    companyFax: '',
    elapsed: 9000,
  };

  test('refuses other sites, wrong formats, bots and bad data', async ({ request, baseURL }) => {
    const headers = { origin: baseURL!, 'x-forwarded-for': address() };
    const status = async (data: unknown, extra: Record<string, string> = {}) =>
      (await request.post(API, { data, headers: { ...headers, ...extra } })).status();

    expect(await status(good, { origin: 'https://evil.example' })).toBe(403);
    expect(await status('name=x', { 'content-type': 'text/plain' })).toBe(415);
    expect(await status([good])).toBe(400);
    expect(await status({ ...good, companyFax: '555' })).toBe(400);
    expect(await status({ ...good, elapsed: 10 })).toBe(400);
    expect(await status({ ...good, message: 'x'.repeat(25_000) })).toBe(413);
    expect(await status({ ...good, email: 'nope', service: 'seo' })).toBe(422);
    expect((await request.get(API)).status()).toBe(405);
  });

  test('admits when delivery is not set up instead of claiming success', async ({
    request,
    baseURL,
  }) => {
    const response = await request.post(API, {
      data: good,
      headers: { origin: baseURL!, 'x-forwarded-for': address() },
    });
    expect(response.status()).toBe(503);
    expect(await response.json()).toEqual({ error: 'unavailable' });
  });

  test('limits repeated messages from one address', async ({ request, baseURL }) => {
    const headers = { origin: baseURL!, 'x-forwarded-for': address() };
    const statuses: number[] = [];
    for (let index = 0; index < 11; index += 1) {
      const data = { ...good, email: 'nope' };
      statuses.push((await request.post(API, { data, headers })).status());
    }
    expect(statuses.slice(0, 10)).toEqual(Array(10).fill(422));
    expect(statuses[10]).toBe(429);
  });
});
