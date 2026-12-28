import { type SeoMeta } from '@/types/content';
import { type FinalCtaContent, type PageHeroContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';

export const CASE_STUDIES_PAGE: {
  seo: SeoMeta;
  hero: PageHeroContent;
  finalCta: FinalCtaContent;
} = {
  seo: {
    title: 'Case Studies: Automation and Website Projects',
    description:
      'Look inside NivoCraft projects: a complete AI receptionist demonstration for a med spa and the build of our own website, each clearly labeled.',
  },
  hero: {
    headline: [{ text: 'Our work, ' }, { text: 'labeled honestly', accent: true }],
    description:
      'Each project says what it is: a demonstration, our own site or client work. We don’t publish results we can’t back up or clients who haven’t agreed.',
  },
  finalCta: {
    eyebrow: 'Yours could be next',
    headline: [{ text: 'Want to see ' }, { text: 'your version of this?', accent: true }],
    description:
      'Tell us about your business and we’ll walk you through which parts would apply to you.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, 20 minutes, no commitment.',
  },
};
