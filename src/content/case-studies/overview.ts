import { type CaseStudiesPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

export const CASE_STUDIES_PAGE: CaseStudiesPageContent = {
  seo: {
    title: 'Case Studies: Websites & Automation for Businesses',
    description:
      'See how NivoCraft builds websites, admin panels and enquiry workflows that bring in leads and save owners time, with screenshots of real client work.',
  },
  hero: {
    headline: [
      { text: 'Work that brings in ' },
      { text: 'customers and saves time', accent: true },
    ],
    description:
      'Each case study shows the business problem, what we built and how the owner uses it every day, with screenshots of the finished work.',
  },
  note: {
    eyebrow: 'How we report',
    headline: [{ text: 'Real work, ' }, { text: 'shown as it is', accent: true }],
    text: 'We publish client projects only with the client’s permission, show screens with sample data where customer details would appear, and quote results only when they have been measured.',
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
