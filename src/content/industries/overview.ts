import { type IndustriesPageContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';

export const INDUSTRIES_PAGE: IndustriesPageContent = {
  seo: {
    title: 'Industries: Med Spas and HVAC Companies',
    description:
      'See how NivoCraft’s websites and AI automation fit med spas and HVAC companies, from after-hours consultations to emergency service requests.',
  },
  hero: {
    headline: [{ text: 'Two industries we ' }, { text: 'plan around closely', accent: true }],
    description:
      'We’d rather know two kinds of business well than claim to know twenty. Pick yours to see the problems we focus on and what we build.',
  },
  overview: {
    headline: [{ text: 'Choose your industry' }],
    panels: [
      {
        slug: 'med-spas',
        title: 'Med Spas',
        description:
          'Patients research treatments at night and message several clinics. A quick, helpful reply can keep the consultation from going elsewhere.',
        points: [
          'AI receptionist for Instagram, text and web chat where supported',
          'Consultation booking, reminders and no-show recovery',
          'Websites that explain treatments and lead to a booking',
          'Clinical questions always go to your licensed staff',
        ],
        linkLabel: 'See med spa solutions',
      },
      {
        slug: 'hvac',
        title: 'HVAC',
        description:
          'Requests pile up on the hottest and coldest days, when every tech is in the field and nobody can get to the phone.',
        points: [
          'After-hours request capture with urgency and address',
          'Estimate follow-up and maintenance reminders',
          'Websites with quote forms and service area pages',
          'Safety issues go straight to your on-call person',
        ],
        linkLabel: 'See HVAC solutions',
      },
    ],
  },
  approach: {
    headline: [{ text: 'What changes ' }, { text: 'from one industry to the next', accent: true }],
    description: 'The tools may be similar. The decisions behind them aren’t.',
    items: [
      {
        title: 'What counts as urgent',
        description:
          'A question after a treatment and a furnace that quits in January both need a person, but not the same person or the same message.',
      },
      {
        title: 'What a booking means',
        description:
          'A med spa books a consultation in a room. An HVAC company sends a tech to an address, inside a time window.',
      },
      {
        title: 'What must never be automated',
        description:
          'We agree on the off-limits topics first. Medical advice is one. Gas and carbon monoxide are others.',
      },
      {
        title: 'What brings people back',
        description:
          'One business runs on treatment plans, the other on seasonal tune-ups. Reminders should follow the right calendar.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'In a different business?',
    headline: [{ text: 'If you book appointments, ' }, { text: 'let’s talk', accent: true }],
    description:
      'Our industry pages cover med spas and HVAC, but the call is open to any U.S. service business. We’ll tell you honestly if we’re a good fit.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, 20 minutes, no commitment.',
  },
};
