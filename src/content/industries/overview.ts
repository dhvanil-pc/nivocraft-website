import { type IndustriesPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

export const INDUSTRIES_PAGE: IndustriesPageContent = {
  seo: {
    title: 'AI Automation & Websites for Med Spas and HVAC',
    description:
      'NivoCraft builds AI automation and websites for med spas and HVAC companies, written around how each business takes inquiries, books work and follows up.',
  },
  hero: {
    headline: [
      { text: 'Built for ' },
      { text: 'med spas and HVAC companies', accent: true },
      { text: ' first' },
    ],
    description:
      'A med spa and an HVAC company both lose customers to slow replies, but for different reasons and through different software. We start with two industries so our examples, wording and integrations fit yours.',
    primaryCta: DISCOVERY_CTA,
  },
  overview: {
    eyebrow: 'Industries we serve',
    headline: [{ text: 'Choose ' }, { text: 'your industry', accent: true }],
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
      {
        slug: 'hvac',
        title: 'HVAC companies',
        description:
          'Missed calls while techs are on jobs, and urgent requests routed to the on-call person.',
        points: [
          'Missed-call text back',
          'Estimate follow-up and maintenance plan reminders',
          'Websites with clear service areas',
        ],
        linkLabel: 'See HVAC solutions',
      },
    ],
  },
  other: {
    eyebrow: 'Other businesses',
    headline: [{ text: 'Not on ' }, { text: 'the list?', accent: true }],
    text: 'If your business depends on calls, inquiries or appointments, such as a dental or physical therapy practice, a home services company or a local professional firm, much of the same work applies. Tell us how you work on a discovery call and we’ll tell you whether we’re a fit.',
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
