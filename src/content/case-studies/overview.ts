import { type CaseStudiesPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

export const CASE_STUDIES_PAGE: CaseStudiesPageContent = {
  seo: {
    title: 'Case Studies: AI Automation & Website Projects',
    description:
      'Look inside NivoCraft projects: a complete AI receptionist demonstration for a med spa and the build of our own website, each clearly labeled.',
  },
  hero: {
    headline: [{ text: 'Our work, ' }, { text: 'labeled honestly', accent: true }],
    description:
      'Each project says what it is: a demonstration, our own site or client work. We publish only results we can back up, and client projects only with the client’s permission.',
  },
  note: {
    eyebrow: 'Why so few',
    headline: [{ text: 'A new studio shows ' }, { text: 'its work differently', accent: true }],
    text: 'NivoCraft was founded in 2026. Rather than invent numbers or borrow logos, we publish projects you can inspect, and we’ll add client work once there are measured results and the client agrees.',
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Want to see ' }, { text: 'your version of this?', accent: true }],
    description:
      'Tell us about your business and we’ll walk you through which parts would apply to you.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
