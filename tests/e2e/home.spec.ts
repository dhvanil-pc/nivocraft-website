import { expect, test, type Page } from '@playwright/test';

test.describe('home page sections', () => {
  test('renders the sections in approved order with one h1', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    for (const name of [
      'Where med spas lose bookings',
      'How our AI receptionist helps your med spa book more consultations',
      'See how AI turns inquiries',
      'Your clinic. Your control',
      'Ready to see it working',
      'From strategy call to',
      'Built for your clinic',
      'Questions from clinic owners',
    ]) {
      await expect(page.getByRole('heading', { name: new RegExp(name) })).toBeVisible();
    }
  });

  test('solution tabs switch the panel with the keyboard', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(6);
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');

    await tabs.first().focus();
    await page.keyboard.press('ArrowDown');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('Choose a time');
  });

  test('the About section links to the founder’s email', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.locator('#about-nivocraft').getByRole('link', { name: 'dhvanil@nivocraft.com' }),
    ).toHaveAttribute('href', 'mailto:dhvanil@nivocraft.com');
  });

  test('FAQ answers open and close without JavaScript', async ({ page }) => {
    await page.goto('/');
    const first = page.locator('#faq details').first();
    await expect(first).toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).not.toHaveAttribute('open', '');
  });
});

test.describe('mobile menu', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1024, 'mobile only');

  test('opens, closes on Escape and returns focus to the trigger', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Open menu' });
    await trigger.click();
    await expect(page.getByRole('link', { name: 'FAQ' }).last()).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('navbar scroll behavior', () => {
  test('stays visible and compacts after scrolling past 100px', async ({ page }) => {
    await page.goto('/');
    const bar = page.getByRole('navigation', { name: 'Main' });
    const expandedHeight = (await bar.boundingBox())?.height ?? 0;

    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
    await expect
      .poll(async () => (await bar.boundingBox())?.height ?? 0)
      .toBeLessThan(expandedHeight);

    const box = await bar.boundingBox();
    expect(Math.round(box?.y ?? -1)).toBe(0);
    await expect(page.getByRole('link', { name: 'NivoCraft home' })).toBeVisible();
    if ((page.viewportSize()?.width ?? 0) < 1024) {
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
    } else {
      await expect(bar.getByRole('link', { name: 'FAQ' })).toBeVisible();
    }
  });

  test('anchor links place the section heading below the navbar', async ({ page }) => {
    await page.goto('/');
    const bar = page.getByRole('navigation', { name: 'Main' });
    const menuButton = page.getByRole('button', { name: 'Open menu' });
    if (await menuButton.isVisible()) {
      await menuButton.click();
      await page.locator('#site-menu').getByRole('link', { name: 'How it works' }).click();
    } else {
      await bar.getByRole('link', { name: 'How it works' }).click();
    }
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
    await page.goto('/');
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
    await page.goto('/#challenges');
    const card = page.getByRole('group', { name: /inquiry left unanswered/ });
    await expect(card).toBeInViewport({ ratio: 1 });

    const rows = page.locator('#challenges ul > li');
    await expect(rows).toHaveCount(6);
    for (const row of await rows.all()) {
      await row.evaluate((element) => element.scrollIntoView({ block: 'center' }));
      await expect(card).toBeInViewport({ ratio: 1 });
      const navBottom = await page
        .getByRole('navigation', { name: 'Main' })
        .evaluate((element) => element.getBoundingClientRect().bottom);
      expect((await card.boundingBox())!.y).toBeGreaterThanOrEqual(navBottom);
    }
  });

  test('the photo block starts level with the heading on desktop', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Alignment is for the two-column layout.');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1400 });
    await page.goto('/#challenges');
    const figure = await page.locator('#challenges figure').boundingBox();
    const eyebrow = await page.locator('#challenges h2').locator('xpath=..').boundingBox();
    expect(Math.abs(figure!.y - eyebrow!.y)).toBeLessThanOrEqual(24);
  });

  test('reads as heading, photo, then list on mobile without sticking', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Single-column layout only.');
    await page.goto('/');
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
    await page.goto('/');
    await page.locator('#solutions [role="tablist"]').evaluate((element) => {
      element.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    await expect.poll(() => rotating(page)).toBe('true');
  }

  test('starts in view, advances by itself and stops off screen', async ({ page }) => {
    await page.goto('/');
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
    await page.goto('/');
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
    await page.goto('/');
    const tabs = page.getByRole('tab');
    await expect(page.getByRole('button', { name: /automatic rotation/ })).toHaveCount(0);

    const track = page.locator('#solutions [class*="pinned"]');
    await expect(track).toHaveCount(1);
    const selectedAt = async (offset: number) => {
      await page.evaluate((delta) => {
        const el = document.querySelector('#solutions [class*="pinned"]')!;
        const start = window.scrollY + el.getBoundingClientRect().top - 76;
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
    expect(frameTop).toBe(76);
  });
});

test.describe('footer', () => {
  test('every link points to a section that exists', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page
      .locator('footer a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
    expect(hrefs.length).toBeGreaterThanOrEqual(14);
    for (const href of hrefs.filter((value) => value.startsWith('#'))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    const contact = page.locator('footer').getByRole('link', { name: 'Contact', exact: true });
    await expect(contact).toHaveAttribute('href', '#book-call');
    // The only other pages linked are the legal pages.
    expect(hrefs.filter((href) => !/^(#|https?:|mailto:|tel:)/.test(href))).toEqual([
      '/privacy-policy',
      '/terms-of-service',
      '/cookie-policy',
    ]);
  });

  test('a solution link opens its preview, also when followed twice', async ({ page }) => {
    await page.goto('/');
    const link = page.locator('footer').getByRole('link', { name: 'Lead follow-up' });
    const tab = page.getByRole('tab', { name: 'Lead follow-up' });
    await link.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(tab).toBeFocused();
    await expect(tab).toBeInViewport();
    await expect(page.getByRole('tabpanel')).toContainText('Jordan');

    await page.getByRole('tab', { name: 'AI front desk' }).click();
    await link.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  });
});

test('buttons keep their text color on hover', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const buttons = page.locator('main a[class*="Button-module"]');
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

test('pointing at a step fills the arrows that lead to it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones fill each arrow on scroll instead.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const steps = page.locator('#how-it-works li');
  const arrowColors = () =>
    page
      .locator('#how-it-works li [class*="__arrow"]')
      .evaluateAll((arrows) => arrows.map((arrow) => getComputedStyle(arrow).backgroundColor));
  const white = 'rgb(255, 255, 255)';
  const teal = 'rgb(0, 111, 99)';

  await steps.nth(0).hover();
  await expect.poll(arrowColors).toEqual([white, white, white]);
  await steps.nth(2).hover();
  await expect.poll(arrowColors).toEqual([teal, teal, white]);
  await steps.nth(3).hover();
  await expect.poll(arrowColors).toEqual([teal, teal, teal]);
});

test('the steps play in order when they scroll into view', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones fill each arrow on scroll instead.');
  await page.goto('/');

  const list = page.locator('#how-it-works ol');
  await expect(list).not.toHaveAttribute('data-playing');
  await list.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  await expect(list).toHaveAttribute('data-playing', 'true');
});

test.describe('discovery call booking', () => {
  test('booking buttons keep the Cal.com link and load its pop-up only after a click', async ({
    page,
  }) => {
    const embedRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('app.cal.com/embed/embed.js')) embedRequests.push(request.url());
    });
    await page.goto('/');
    const button = page.getByRole('link', { name: 'Book a Free Strategy Call' }).first();
    await expect(button).toHaveAttribute('href', 'https://cal.com/nivocraft/discovery-call');
    expect(embedRequests).toHaveLength(0);

    const loaded = page.waitForRequest(/app\.cal\.com\/embed\/embed\.js/);
    await button.click();
    await loaded;
    await expect(page).toHaveURL(/\/$/);
  });

  test('the legal pages have content and the favicon is served', async ({ page, request }) => {
    for (const path of ['/privacy-policy', '/terms-of-service', '/cookie-policy']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByText('We’re preparing this page')).toHaveCount(0);
    }
    expect((await request.get('/favicon.ico')).ok()).toBe(true);
  });
});
