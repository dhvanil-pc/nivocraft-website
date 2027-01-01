import { ROUTES } from '@/config/routes';
import { type AboutLedgerContent } from '@/types/pages/lane-c';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';

/** Verified facts only: founded 2026, run by Dhvanil Patel; no office, awards or client counts. */
export const ABOUT: AboutLedgerContent = {
  seo: {
    title: 'About NivoCraft: AI Automation & Website Studio',
    description:
      'NivoCraft builds websites, admin panels and AI automation for service businesses. See how we work and who leads your project.',
  },
  hero: {
    headline: [{ text: 'We build websites and automation that make work easier' }],
    description:
      'NivoCraft builds websites and custom admin panels that help customers find and contact you. Separately, we build AI automation for routine work, from booking and reminders to data entry and reports.',
  },
  letterHeadline: 'A note from Dhvanil',
  letter: [
    'I’m Dhvanil Patel. I started NivoCraft in 2026 to build websites and AI automation, and to give practical AI advice, for U.S. service businesses.',
    'You work with me from the first call to handover. I ask how your business runs before I suggest any software. Then I explain each decision in plain English and put the scope and costs in writing.',
    'If something isn’t worth the money, I’ll tell you before you pay for it. Clinical and sensitive questions stay with your team, not with software.',
  ],
  story: {
    headline: 'Why small teams need a hand',
    paragraphs: [
      'Larger companies have staff whose whole job is answering inquiries, following up and keeping records clean. A med spa with two people at the front desk usually doesn’t.',
      'Good automation and a clear website close much of that gap, but only if they’re built around how the business really works. That’s the job NivoCraft takes on: start with the problem, build the smallest useful thing, and hand it over in a form the owner controls.',
      'For one client, we built a product website with quote requests and an admin panel where the owner handles inquiries and updates the site.',
    ],
    link: { label: 'Read the case study', href: ROUTES.caseStudies },
  },
  facts: [
    { term: 'Founded', value: '2026' },
    { term: 'Builds', value: 'Websites, admin panels, AI automation' },
    { term: 'For', value: 'Service businesses, U.S. first' },
    { term: 'Led by', value: 'Dhvanil Patel' },
  ],
  principles: {
    headline: 'Principles we hold ourselves to',
    items: [
      {
        title: 'Start with the problem, not the tool',
        description:
          'We ask what’s costing you time or customers before we mention any software. Sometimes the fix is smaller than you expected, and sometimes it isn’t AI at all.',
      },
      {
        title: 'Put it in writing',
        description:
          'Scope, timeline and every cost, including third-party tools, are agreed in writing before work starts.',
      },
      {
        title: 'Keep people in charge',
        description:
          'Automation handles routine work. Decisions that need judgment, and anything clinical or sensitive, go to your team.',
      },
      {
        title: 'Say what’s true',
        description: 'No invented results, no borrowed logos and no promises we can’t keep.',
      },
      {
        title: 'Make it easy to leave',
        description:
          'Accounts in your name, documentation you can use and widely known tools. You should stay because the work is good, not because you’re locked in.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Talk with us for 20 minutes' }],
    description:
      'Tell us about your business. If we can help, we’ll explain how. If we can’t, we’ll say that too.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
