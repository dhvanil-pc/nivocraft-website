import { type SeoMeta } from '@/types/content';

export const CASE_STUDIES_HUB = {
  seo: {
    title: 'Case Studies: AI Automation & Website Projects',
    description:
      'Look inside NivoCraft projects: a complete AI receptionist demonstration for a med spa and the build of our own website, each clearly labeled.',
  } satisfies SeoMeta,
  intro: {
    label: 'Case studies',
    title: 'Our work, labeled honestly',
    lede: 'Each project says what it is: a demonstration, our own site or client work. We publish only results we can back up, and client projects only with the client’s permission.',
  },
  note: {
    label: 'Why so few',
    title: 'A new studio shows its work differently',
    text: 'NivoCraft was founded in 2026. Rather than invent numbers or borrow logos, we publish projects you can inspect, and we’ll add client work once there are measured results and the client agrees.',
  },
  cta: {
    title: 'Want to see your version of this?',
    text: 'Tell us about your business and we’ll walk you through which parts would apply to you.',
  },
};
