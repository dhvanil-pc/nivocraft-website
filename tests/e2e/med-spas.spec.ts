import { expect, test, type Page } from '@playwright/test';

/** The original landing page, now the med spa industry page. */
const PAGE = '/industries/med-spas/';

test.describe('med spa page sections', () => {
  test('renders the sections in approved order with one h1', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    for (const name of [
      'Where med spas lose bookings',
      'How our AI receptionist helps your med spa book more consultations',
      'Your clinic. Your control',
      'Med spa website development that',
      'Ready to see it working',
      'From strategy call to',
      'Built for your clinic',
      'Questions from clinic owners',
    ]) {
      await expect(page.getByRole('heading', { name: new RegExp(name) })).toBeVisible();
    }
  });

  test('solution tabs switch the panel with the keyboard', async ({ page }) => {
    await page.goto(PAGE);
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(6);
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');

    await tabs.first().focus();
    await page.keyboard.press('ArrowDown');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('Choose a time');
  });

  test('the About section links to the founder’s email', async ({ page }) => {
    await page.goto(PAGE);
    await expect(
      page.locator('#about-nivocraft').getByRole('link', { name: 'dhvanil@nivocraft.com' }),
    ).toHaveAttribute('href', 'mailto:dhvanil@nivocraft.com');
  });

  test('shows six questions and keeps the rest under More questions', async ({ page }) => {
    await page.goto(PAGE);
    const shown = page.locator('#faq details:not([data-more]) > summary:visible');
    await expect(shown).toHaveCount(6);
    await page.getByText('More questions', { exact: true }).click();
    await expect(shown).toHaveCount(await page.locator('#faq details:not([data-more])').count());
    await expect(page.locator('#faq')).toContainText('Let’s Talk About Your Clinic');
  });

  test('FAQ answers open and close without JavaScript', async ({ page }) => {
    await page.goto(PAGE);
    const first = page.locator('#faq details').first();
    await expect(first).toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).not.toHaveAttribute('open', '');
  });
});

test.describe('navbar scroll behavior', () => {
  test('stays visible after scrolling, with the strategy call button', async ({
    page,
    isMobile,
  }) => {
    await page.goto(PAGE);
    const bar = page.getByRole('navigation', { name: 'Main' });
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));

    await expect.poll(async () => Math.round((await bar.boundingBox())?.y ?? -1)).toBe(0);
    await expect(page.getByRole('link', { name: 'NivoCraft home' })).toBeVisible();
    if (isMobile) {
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
    } else {
      await expect(bar.getByRole('link', { name: 'Book a Free Strategy Call' })).toBeVisible();
    }
  });

  test('anchor links place the section heading below the navbar', async ({ page }) => {
    await page.goto(PAGE);
    const bar = page.getByRole('navigation', { name: 'Main' });
    await page.getByRole('link', { name: 'See how it works' }).click();
    const heading = page.locator('#how-it-works h2');
    const viewportHeight = page.viewportSize()?.height ?? 0;

    // Wait for the smooth scroll to bring the heading into view before checking its offset.
    await expect
      .poll(async () => (await heading.boundingBox())?.y ?? Number.POSITIVE_INFINITY)
      .toBeLessThan(viewportHeight);

    await expect
      .poll(async () => {
        const headingBox = await heading.boundingBox();
        const barBox = await bar.boundingBox();
        return (headingBox?.y ?? 0) - ((barBox?.y ?? 0) + (barBox?.height ?? 0));
      })
      .toBeGreaterThanOrEqual(0);
  });
});

test.describe('solves links', () => {
  test('a Solves chip opens the matching challenge', async ({ page }) => {
    await page.goto(PAGE);
    // Wait for hydration: the tab list only reports its mobile orientation after the client mounts.
    const isMobile = (page.viewportSize()?.width ?? 1280) < 768;
    await expect(page.getByRole('tablist')).toHaveAttribute(
      'aria-orientation',
      isMobile ? 'horizontal' : 'vertical',
    );
    // Phones skip the chips: the description above the preview already names what each fixes.
    const chip = page.locator('#solutions').getByRole('link', { name: 'Busy front desk' }).first();
    if (isMobile) {
      await expect(chip).toBeHidden();
      return;
    }
    await chip.click();
    await expect(page).toHaveURL(/#challenge-busy-front-desk$/);
    await expect(page.locator('#challenge-busy-front-desk')).toBeInViewport();
  });
});

test.describe('challenges section', () => {
  test('the inquiry card stays in view beside the list on desktop', async ({ page, isMobile }) => {
    test.skip(isMobile, 'The photo is sticky on desktop only.');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(PAGE);
    const card = page.getByRole('group', { name: /inquiry left unanswered/ });
    const rows = page.locator('#challenges ul > li');
    await expect(rows).toHaveCount(6);

    // The heading sits above both columns, so the photo pins once the list has reached the top.
    await page
      .locator('#challenges ul')
      .evaluate((element) => element.scrollIntoView({ block: 'start' }));
    await expect(card).toBeInViewport({ ratio: 1 });

    for (const row of (await rows.all()).slice(2)) {
      await row.evaluate((element) => element.scrollIntoView({ block: 'center' }));
      await expect(card).toBeInViewport({ ratio: 1 });
      const navBottom = await page
        .getByRole('navigation', { name: 'Main' })
        .evaluate((element) => element.getBoundingClientRect().bottom);
      expect((await card.boundingBox())!.y).toBeGreaterThanOrEqual(navBottom);
    }
  });

  test('the heading sits above the photo and list, which start level', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Alignment is for the two-column layout.');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1400 });
    await page.goto(`${PAGE}#challenges`);
    const heading = (await page.locator('#challenges h2').boundingBox())!;
    const figure = (await page.locator('#challenges figure').boundingBox())!;
    const list = (await page.locator('#challenges ul').boundingBox())!;
    expect(heading.y + heading.height).toBeLessThan(Math.min(figure.y, list.y));
    expect(Math.abs(heading.x - figure.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(figure.y - list.y)).toBeLessThanOrEqual(24);
  });

  test('reads as heading, photo, then list on mobile without sticking', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Single-column layout only.');
    await page.goto(PAGE);
    const top = async (selector: string) => (await page.locator(selector).first().boundingBox())!.y;
    const heading = await top('#challenges h2');
    const photo = await top('#challenges figure');
    const list = await top('#challenges ul');
    expect(heading).toBeLessThan(photo);
    expect(photo).toBeLessThan(list);
    await expect(page.locator('#challenges figure')).not.toHaveCSS('position', 'sticky');
  });
});

test.describe('solutions rotation', () => {
  const rotating = (page: Page) =>
    page.locator('#solutions [data-rotating]').getAttribute('data-rotating');

  async function showSolutions(page: Page) {
    await page.goto(PAGE);
    await page.locator('#solutions [role="tablist"]').evaluate((element) => {
      element.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    await expect.poll(() => rotating(page)).toBe('true');
  }

  test('starts in view, advances by itself and stops off screen', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('button', { name: 'Pause automatic rotation' })).toBeAttached();
    expect(await rotating(page)).toBe('false');

    await showSolutions(page);
    const tabs = page.getByRole('tab');
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true', { timeout: 12_000 });

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect.poll(() => rotating(page)).toBe('false');
  });

  test('shows the matching preview for all six, loops, and keeps its height', async ({ page }) => {
    await page.clock.install();
    await showSolutions(page);
    const tabs = page.getByRole('tab');
    const section = page.locator('#solutions');
    const height = (await section.boundingBox())!.height;
    const previews = [
      'Website chat',
      'Online booking',
      'How much is lip filler',
      'Reply C to confirm',
      'we missed you',
      'CRM record',
    ];
    for (const [index, text] of [...previews, previews[0]!].entries()) {
      const tab = tabs.nth(index % previews.length);
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(page.getByRole('tabpanel')).toHaveCount(1);
      await expect(page.getByRole('tabpanel')).toContainText(text);
      await expect.poll(async () => (await section.boundingBox())!.height).toBe(height);
      await page.clock.fastForward(7000);
    }
  });

  test('selecting pauses until Play, and focus stays put', async ({ page }) => {
    await showSolutions(page);
    const tab = page.getByRole('tab', { name: 'Appointment reminders' });
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(tab).toBeFocused();
    expect(await rotating(page)).toBe('false');

    await page.getByRole('button', { name: 'Play automatic rotation' }).click();
    await expect.poll(() => rotating(page)).toBe('true');
    const pause = page.getByRole('button', { name: 'Pause automatic rotation' });
    await expect(pause).toBeFocused();
    await pause.click();
    await expect.poll(() => rotating(page)).toBe('false');
  });

  test('keyboard focus pauses and a hovering mouse only holds', async ({ page, isMobile }) => {
    await showSolutions(page);
    if (!isMobile) {
      await page.getByRole('tab').nth(2).hover();
      await page.mouse.move(400, 300);
      await page.getByRole('tab').nth(2).hover();
      await expect.poll(() => rotating(page)).toBe('false');
      await page.mouse.move(2, 2);
      await expect.poll(() => rotating(page)).toBe('true');
    }
    await page.getByRole('tab').first().focus();
    await expect.poll(() => rotating(page)).toBe('false');
    await expect(page.getByRole('button', { name: 'Play automatic rotation' })).toBeVisible();
  });

  test('pauses while the browser tab is hidden', async ({ page }) => {
    await showSolutions(page);
    const setHidden = (hidden: boolean) =>
      page.evaluate((value) => {
        Object.defineProperty(document, 'hidden', { value, configurable: true });
        document.dispatchEvent(new Event('visibilitychange'));
      }, hidden);
    await setHidden(true);
    await expect.poll(() => rotating(page)).toBe('false');
    await setHidden(false);
    await expect.poll(() => rotating(page)).toBe('true');
  });

  test('reduced motion turns rotation off and keeps manual selection', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(PAGE);
    // Wait for hydration: the tab list only reports its mobile orientation after the client mounts.
    const isMobile = (page.viewportSize()?.width ?? 1280) < 768;
    await expect(page.getByRole('tablist')).toHaveAttribute(
      'aria-orientation',
      isMobile ? 'horizontal' : 'vertical',
    );
    const tab = page.getByRole('tab', { name: 'Lead follow-up' });
    await tab.click();
    await expect(page.getByRole('tabpanel')).toContainText('Jordan');
    expect(await rotating(page)).toBe('false');
    await expect(page.getByRole('button', { name: /automatic rotation/ })).toHaveCount(0);
  });
});

test.describe('solutions scroll pin', () => {
  test('the preview stays pinned while scrolling steps through the solutions', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Pinning is for large screens only.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PAGE);
    const tabs = page.getByRole('tab');
    await expect(page.getByRole('button', { name: /automatic rotation/ })).toHaveCount(0);

    const track = page.locator('#solutions [class*="pinned"]');
    await expect(track).toHaveCount(1);
    const selectedAt = async (offset: number) => {
      await page.evaluate((delta) => {
        const el = document.querySelector('#solutions [class*="pinned"]')!;
        const header = document.querySelector('header')!.getBoundingClientRect().height;
        const start = window.scrollY + el.getBoundingClientRect().top - header;
        window.scrollTo({ top: start + delta, behavior: 'instant' });
      }, offset);
      await expect(page.locator('#solutions [class*="pinFrame"]')).toBeAttached();
      for (let index = 0; index < 6; index += 1) {
        if ((await tabs.nth(index).getAttribute('aria-selected')) === 'true') return index;
      }
      return -1;
    };

    await expect.poll(() => selectedAt(100)).toBe(0);
    await expect.poll(() => selectedAt(900)).toBe(2);
    await expect.poll(() => selectedAt(1950)).toBe(5);
    const frameTop = await page
      .locator('#solutions [class*="pinFrame"]')
      .evaluate((element) => Math.round(element.getBoundingClientRect().top));
    const headerHeight = await page
      .locator('header')
      .evaluate((element) => Math.round(element.getBoundingClientRect().height));
    expect(frameTop).toBe(headerHeight);
  });
});

test('buttons keep their text color on hover', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PAGE);

  const buttons = page.locator('main a[class*="Button-module"]:visible');
  await expect(buttons.first()).toBeVisible();
  const count = await buttons.count();
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index += 1) {
    const button = buttons.nth(index);
    const styles = () =>
      button.evaluate((element) => {
        const { color, backgroundColor } = getComputedStyle(element);
        return { color, backgroundColor };
      });

    const before = await styles();
    await button.hover();
    await expect
      .poll(async () => (await styles()).backgroundColor)
      .not.toBe(before.backgroundColor);
    expect((await styles()).color).toBe(before.color);
  }
});

test('how it works lists four numbered steps in order', async ({ page }) => {
  await page.goto(PAGE);
  const steps = page.locator('#how-it-works ol > li');
  await expect(steps).toHaveCount(4);
  await expect(steps.locator('h3')).toHaveText([
    'Step 1: Book a strategy call',
    'Step 2: Map your workflow',
    'Step 3: Build your automation',
    'Step 4: Test and launch',
  ]);
});

test('the example website is labelled and the front-desk photo appears once', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator('#med-spa-website figcaption')).toHaveText(
    'Sample, fictional business',
  );
  await expect(page.locator('main img[src*="hero-front-desk-consultation"]')).toHaveCount(1);
  await expect(page.locator('main img[src*="challenges-patient-waiting"]')).toHaveCount(1);
});

test.describe('discovery call booking', () => {
  test('booking buttons keep the Cal.com link and load its pop-up only after a click', async ({
    page,
  }) => {
    const embedRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('app.cal.com/embed/embed.js')) embedRequests.push(request.url());
    });
    await page.goto(PAGE);
    const button = page.getByRole('link', { name: 'Book a Free Strategy Call' }).first();
    await expect(button).toHaveAttribute('href', 'https://cal.com/nivocraft/discovery-call');
    expect(embedRequests).toHaveLength(0);

    const loaded = page.waitForRequest(/app\.cal\.com\/embed\/embed\.js/);
    await button.click();
    await loaded;
    await expect(page).toHaveURL(/\/industries\/med-spas\/$/);
  });

  test('if the pop-up cannot load, the booking page opens instead', async ({ page, context }) => {
    await context.route('https://app.cal.com/**', (route) => route.abort());
    await context.route('https://cal.com/**', (route) =>
      route.fulfill({ body: 'Booking page', contentType: 'text/html' }),
    );
    await page.goto(PAGE);
    const opened = context.waitForEvent('page');
    await page.getByRole('link', { name: 'Book a Free Strategy Call' }).first().click();
    expect((await opened).url()).toBe('https://cal.com/nivocraft/discovery-call');
  });
});
