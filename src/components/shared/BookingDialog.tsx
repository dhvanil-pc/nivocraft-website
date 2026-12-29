'use client';

import { useEffect } from 'react';

import { BOOKING_URL } from '@/config/business';

/** The scheduling link path on Cal.com, taken from the one shared booking URL. */
const CAL_LINK = new URL(BOOKING_URL).pathname.slice(1);
const NAMESPACE = 'discovery-call';
const EMBED_SCRIPT = 'https://app.cal.com/embed/embed.js';
/** How long a visitor waits for the pop-up before the plain booking page opens instead. */
const LOAD_TIMEOUT_MS = 6000;

let embed: 'unused' | 'loading' | 'ready' | 'failed' = 'unused';
/** Set by a click while the script is still loading; a failure then opens the plain page. */
let waiting = false;

/** Opens the booking page in a new tab, or in this one if the browser blocks new tabs. */
function openBookingPage() {
  const tab = window.open(BOOKING_URL, '_blank');
  if (tab) tab.opener = null;
  else window.location.assign(BOOKING_URL);
}

/** Drops queued pop-up commands, so a late script load can't open a second calendar. */
function clearQueue() {
  const cal = (window as unknown as { Cal?: CalApi }).Cal;
  if (!cal) return;
  cal.q = [];
  for (const api of Object.values(cal.ns)) api.q = [];
}

/** Gives up on the pop-up and sends a visitor who clicked to the plain booking page. */
function fail() {
  if (embed !== 'loading') return;
  embed = 'failed';
  clearQueue();
  if (waiting) openBookingPage();
  waiting = false;
}

/**
 * An ad blocker or outage can stop the embed. Loading may start on hover, so the timeout only
 * starts once someone clicks (see onClick); a failed load before any click just leaves the booking
 * links working as plain links.
 */
function watchLoading(script: HTMLScriptElement) {
  embed = 'loading';
  script.addEventListener('load', () => {
    if (embed === 'loading') embed = 'ready';
    waiting = false;
  });
  script.addEventListener('error', fail);
}

type Queued = { q: unknown[][] };
type CalNamespace = ((...args: unknown[]) => void) & Queued;
type CalApi = ((...args: unknown[]) => void) &
  Queued & { loaded?: boolean; ns: Record<string, CalNamespace> };

/** Sets up the command queue exactly as Cal.com's official embed snippet does. */
function installCal(): CalApi {
  const w = window as unknown as { Cal?: CalApi };
  if (w.Cal) return w.Cal;

  const push = (target: Queued, args: unknown[]) => void target.q.push(args);
  const cal = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const script = document.createElement('script');
      script.src = EMBED_SCRIPT;
      watchLoading(script);
      document.head.appendChild(script);
      cal.loaded = true;
    }
    if (args[0] === 'init') {
      const api = Object.assign((...a: unknown[]) => push(api, a), { q: [] as unknown[][] });
      const namespace = args[1];
      if (typeof namespace === 'string') {
        cal.ns[namespace] = cal.ns[namespace] || api;
        push(cal.ns[namespace], args);
        push(cal, ['initNamespace', namespace]);
      } else {
        push(cal, args);
      }
      return;
    }
    push(cal, args);
  } as CalApi;
  cal.q = [];
  cal.ns = {};
  w.Cal = cal;
  return cal;
}

/**
 * Starts downloading the embed script before the click: on hover, keyboard focus or the first touch
 * of a booking link. The click itself then opens the calendar without the download wait, which was
 * the main delay after pressing a booking button.
 */
function warmUp() {
  if (embed !== 'unused') return;
  try {
    const cal = installCal();
    if (!cal.ns[NAMESPACE]) cal('init', NAMESPACE, { origin: 'https://app.cal.com' });
  } catch {
    // The click handler falls back to the plain booking page.
  }
}

/** Marks the pressed link as busy until Cal.com reports its pop-up is ready, or a few seconds pass. */
function showBusy(link: Element) {
  link.setAttribute('aria-busy', 'true');
  const clear = () => link.removeAttribute('aria-busy');
  window.setTimeout(clear, LOAD_TIMEOUT_MS);
  try {
    const api = (window as unknown as { Cal?: CalApi }).Cal?.ns[NAMESPACE];
    api?.('on', { action: 'linkReady', callback: clear });
    api?.('on', { action: 'linkFailed', callback: clear });
  } catch {
    clear();
  }
}

/**
 * Cal.com's own pop-up (their embed script): the page stays visible and dimmed behind the
 * calendar, with a close icon in the top right. The script loads when a visitor shows intent (hover,
 * focus or touch on a booking link) or clicks, never on page load. Returns false if it cannot start, so the caller opens the plain link.
 */
function openCalendar(): boolean {
  try {
    const cal = installCal();
    if (!cal.ns[NAMESPACE]) cal('init', NAMESPACE, { origin: 'https://app.cal.com' });
    const api = cal.ns[NAMESPACE];
    if (!api) return false;
    api('ui', { theme: 'dark', layout: 'month_view', hideEventTypeDetails: false });
    api('modal', { calLink: CAL_LINK, config: { layout: 'month_view', theme: 'dark' } });
    return true;
  } catch {
    return false;
  }
}

/** Opens Cal.com's pop-up for any link marked `data-booking`. Mounted once in the root layout. */
export function BookingDialog() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest('a[data-booking]');
      // After a failed load the link simply works as a link.
      if (!link || embed === 'failed') return;
      event.preventDefault();
      if (!openCalendar()) {
        openBookingPage();
        return;
      }
      showBusy(link);
      if (embed === 'loading' && !waiting) {
        waiting = true;
        window.setTimeout(() => {
          if (waiting) fail();
        }, LOAD_TIMEOUT_MS);
      }
    }

    function onIntent(event: Event) {
      if ((event.target as Element | null)?.closest?.('a[data-booking]')) warmUp();
    }

    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
    document.addEventListener('touchstart', onIntent, { passive: true });
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onIntent);
      document.removeEventListener('focusin', onIntent);
      document.removeEventListener('touchstart', onIntent);
    };
  }, []);

  return null;
}
