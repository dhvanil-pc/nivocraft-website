import { type CaseStudy } from '@/types/content';
import { type CaseStudyLayout } from '@/types/pages/lane-d';

const SHUBH_IMAGES = '/images/case-studies/shubh-global-trade';

const LAYOUTS: Record<string, CaseStudyLayout> = {
  'shubh-global-trade': {
    built: 'Product website, private admin panel, quote form and inquiry inbox',
    highlights: [0, 2, 3],
    groups: [
      { title: 'Customer experience', parts: [0, 1] },
      { title: 'Inquiries', parts: [2] },
      { title: 'Admin panel', parts: [3, 4, 5] },
    ],
    views: [
      { label: 'Website', src: `${SHUBH_IMAGES}/website-home-ro-plants-gandhinagar.webp` },
      { label: 'Admin panel', src: `${SHUBH_IMAGES}/admin-dashboard-enquiries.webp` },
    ],
  },
};

/** The layout for a study. One without its own entry gets a single group with every part. */
export function getCaseStudyLayout(study: CaseStudy): CaseStudyLayout {
  return (
    LAYOUTS[study.slug] ?? {
      built: study.solution.map((part) => part.title).join(', '),
      highlights: [0, 1, 2],
      groups: [{ parts: study.solution.map((_, index) => index) }],
    }
  );
}
