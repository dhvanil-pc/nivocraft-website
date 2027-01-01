import { ROUTES } from '@/config/routes';
import { type AboutPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';

/** Verified facts only: founded 2026, run by Dhvanil Patel; no office, awards or client counts. */
export const ABOUT: AboutPageContent = {
  seo: {
    title: 'About NivoCraft: AI Automation & Website Studio',
    description:
      'NivoCraft builds websites, admin panels and AI automation that bring in enquiries and cut admin for service businesses. See how we work and who leads it.',
  },
  hero: {
    headline: [
      { text: 'We build the systems that ' },
      { text: 'bring in work and keep it moving', accent: true },
    ],
    description:
      'NivoCraft builds websites, custom admin panels and AI automation for service businesses: pages that turn searches into enquiries, and workflows that answer, book and follow up so fewer customers slip away.',
    primaryCta: DISCOVERY_CTA,
  },
  facts: [
    { term: 'Founded', value: '2026' },
    { term: 'Builds', value: 'Websites, admin panels, AI automation' },
    { term: 'For', value: 'Service businesses, U.S. first' },
    { term: 'Led by', value: 'Dhvanil Patel' },
  ],
  story: {
    eyebrow: 'Why NivoCraft exists',
    headline: [
      { text: 'Small businesses deserve ' },
      { text: 'the systems big ones have', accent: true },
    ],
    paragraphs: [
      'Larger companies have staff whose whole job is answering inquiries quickly, following up and keeping records clean. A med spa with two people at the front desk, or a local business where the owner still answers the phone, usually doesn’t.',
      'Good automation and a clear website close much of that gap, but only if they’re built around how the business really works. That’s the job NivoCraft takes on: start with the problem, build the smallest useful thing, and hand it over in a form the owner controls.',
      'You can see it in our client work: for a water treatment supplier we built a product website that brings in quote requests and an admin panel where the owner answers every enquiry and updates the site without a developer.',
    ],
    link: { label: 'Read the case study', href: ROUTES.caseStudy('shubh-global-trade') },
  },
  principles: {
    eyebrow: 'How we work',
    headline: [{ text: 'Principles we ' }, { text: 'hold ourselves to', accent: true }],
    items: [
      {
        icon: 'Search',
        title: 'Start with the problem, not the tool',
        description:
          'We ask what’s costing you time or customers before we mention any software. Sometimes the fix is smaller than you expected, and sometimes it isn’t AI at all.',
      },
      {
        icon: 'FileText',
        title: 'Put it in writing',
        description:
          'Scope, timeline and every cost, including third-party tools, are agreed in writing before work starts.',
      },
      {
        icon: 'UserCheck',
        title: 'Keep people in charge',
        description:
          'Automation handles routine work. Decisions that need judgment, and anything clinical or sensitive, go to your team.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Say what’s true',
        description: 'No invented results, no borrowed logos and no promises we can’t keep.',
      },
      {
        icon: 'KeyRound',
        title: 'Make it easy to leave',
        description:
          'Accounts in your name, documentation you can use and widely known tools. You should stay because the work is good, not because you’re locked in.',
      },
    ],
  },
  founder: {
    eyebrow: 'Who leads your project',
    headline: [{ text: 'One contact, ' }, { text: 'start to finish', accent: true }],
    paragraphs: [
      'Dhvanil Patel leads every NivoCraft project, from the first call to handover. You always know who is building your system and whom to ask.',
      'Each decision is explained in plain English, and if something isn’t worth the money, you hear that before you pay for it.',
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Twenty minutes, ' }, { text: 'one straight answer', accent: true }],
    description:
      'Tell us about your business. If we can help, we’ll explain how. If we can’t, we’ll say that too.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
