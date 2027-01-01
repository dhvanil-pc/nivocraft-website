import { ROUTES } from '@/config/routes';
import { type IndustriesPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';
import { MED_SPAS } from './med-spas';

/** Pairs a med spa challenge with the solution that solves it, in the approved Med Spas words. */
function problemRow(challenge: string, solution: string) {
  const problem = MED_SPAS.challenges.items.find((item) => item.title === challenge);
  const fix = MED_SPAS.solutions.tabs.find((tab) => tab.title === solution);
  if (!problem || !fix) throw new Error(`Missing med spa copy: ${challenge} / ${solution}`);
  return {
    icon: problem.icon,
    problem: problem.title,
    detail: problem.description,
    fix: fix.description,
  };
}

export const INDUSTRIES_PAGE: IndustriesPageContent = {
  seo: {
    title: 'AI Automation & Websites, Starting With Med Spas',
    description:
      'NivoCraft builds AI automation and websites for U.S. service businesses, starting with med spas, written around how you take inquiries, book and follow up.',
  },
  hero: {
    headline: [{ text: 'Built for ' }, { text: 'med spas', accent: true }, { text: ' first' }],
    description:
      'Med spas can lose customers to slow replies, often after hours. We start with med spas so our examples, wording and integrations fit how you work.',
    primaryCta: DISCOVERY_CTA,
  },
  problems: {
    eyebrow: MED_SPAS.challenges.eyebrow,
    headline: MED_SPAS.challenges.headline,
    description: MED_SPAS.challenges.subtitle,
    items: [
      problemRow('After-hours inquiries', 'AI front desk'),
      problemRow('Missed follow-ups', 'Lead follow-up'),
      problemRow('No-shows', 'Appointment reminders'),
      problemRow('Missed rebookings', 'No-show and rebooking recovery'),
    ],
  },
  overview: {
    eyebrow: 'Industries we serve',
    headline: [{ text: 'Our ' }, { text: 'featured industry', accent: true }],
    panels: [
      {
        slug: 'med-spas',
        title: 'Med spas and aesthetic clinics',
        description:
          'After-hours inquiries, consultation booking, reminders, no-show recovery and rebooking.',
        points: [
          'AI receptionist and booking',
          'Websites that build trust',
          'Clinical questions always go to your licensed staff',
        ],
        linkLabel: 'See med spa solutions',
      },
    ],
  },
  other: {
    eyebrow: 'Other businesses',
    headline: [{ text: 'Another ' }, { text: 'service business?', accent: true }],
    text: 'If your business depends on calls, inquiries or appointments, such as a dental or physical therapy practice, a home services company or a local professional firm, much of the same work applies. Tell us how you work on a discovery call and we’ll tell you whether we’re a fit.',
    link: { label: 'See our services', href: ROUTES.services },
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Talk it through ' }, { text: 'for your business', accent: true }],
    description:
      'Twenty minutes on how inquiries, bookings and follow-ups work in your business today, and where they slip.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
