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

/** Opens the booking page in a new tab, or in this one if the browser blocks new tabs. */
function openBookingPage() {
  const tab = window.open(BOOKING_URL, '_blank');
  if (tab) tab.opener = null;
  else window.location.assign(BOOKING_URL);
}

/** An ad blocker or outage can stop the embed. The visitor still gets to the calendar. */
function watchLoading(script: HTMLScriptElement) {
  embed = 'loading';
  const fail = () => {
    if (embed !== 'loading') return;
    embed = 'failed';
    openBookingPage();
  };
  const timer = window.setTimeout(fail, LOAD_TIMEOUT_MS);
  script.addEventListener('load', () => {
    window.clearTimeout(timer);
    if (embed === 'loading') embed = 'ready';
  });
  script.addEventListener('error', () => {
    window.clearTimeout(timer);
    fail();
  });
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
 * Cal.com's own pop-up (their embed script): the page stays visible and dimmed behind the
 * calendar, with a close icon in the top right. The script loads on the first click on a booking
 * link, never on page load. Returns false if it cannot start, so the caller opens the plain link.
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
      if (!openCalendar()) openBookingPage();
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
