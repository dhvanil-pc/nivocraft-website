import { type AboutPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';

/** Verified facts only: founded 2026, one-person studio, no office, awards or client counts. */
export const ABOUT: AboutPageContent = {
  seo: {
    title: 'About NivoCraft: Founder-Led AI & Web Studio',
    description:
      'NivoCraft is a founder-led studio, started in 2026, building AI automation and websites and giving AI advice to U.S. service businesses. Meet Dhvanil Patel.',
  },
  hero: {
    headline: [
      { text: 'A small studio where you talk to ' },
      { text: 'the person doing the work', accent: true },
    ],
    description:
      'NivoCraft builds AI automation and websites, and gives practical AI advice, for service businesses in the United States. It was started in 2026 by Dhvanil Patel and is a one-person studio: the founder plans, builds and supports every project.',
    primaryCta: DISCOVERY_CTA,
  },
  facts: [
    { term: 'Founded', value: '2026' },
    { term: 'Team', value: 'One person: Dhvanil Patel, founder' },
    { term: 'Serves', value: 'U.S. service businesses' },
    { term: 'Services', value: 'AI automation, websites, AI consulting' },
  ],
  story: {
    eyebrow: 'Why NivoCraft exists',
    headline: [
      { text: 'Small businesses deserve ' },
      { text: 'the systems big ones have', accent: true },
    ],
    paragraphs: [
      'Larger companies have staff whose whole job is answering inquiries quickly, following up and keeping records clean. A med spa with two people at the front desk, or an HVAC company where the owner still answers the phone, usually doesn’t.',
      'Good automation and a clear website close much of that gap, but only if they’re built around how the business really works. That’s the job NivoCraft takes on: start with the problem, build the smallest useful thing, and hand it over in a form the owner controls.',
      'We’re a young company, so we’d rather show our work than inflate it. Every case study says plainly whether it’s a demonstration, our own site or client work.',
    ],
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
    eyebrow: 'The founder',
    headline: [{ text: 'Meet ' }, { text: 'Dhvanil', accent: true }],
    paragraphs: [
      'I started NivoCraft to build the kind of systems I wish every small business had: websites that explain clearly what you do, and automations that make sure no inquiry gets forgotten.',
      'When you work with NivoCraft, you work with me from the first call to handover. I explain each decision in plain English and tell you when something isn’t worth doing.',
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
