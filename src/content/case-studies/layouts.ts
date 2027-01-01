import { getOfferings } from '@/content/services';
import { type CaseStudy } from '@/types/content';
import { type CaseStudyLayout, type ScreenshotCrop } from '@/types/pages/lane-d';

const SHUBH_IMAGES = '/images/case-studies/shubh-global-trade';

function crop(x: number, y: number, width: number, height: number): ScreenshotCrop {
  return { x, y, width, height };
}

const LAYOUTS: Record<string, CaseStudyLayout> = {
  'shubh-global-trade': {
    built: 'Product website, private admin panel, quote form and inquiry inbox',
    highlights: [0, 2, 3],
    groups: [
      { title: 'Customer experience', parts: [0, 1] },
      { title: 'Inquiries', parts: [2] },
      { title: 'Admin panel', parts: [3, 4, 5] },
    ],
    domain: 'shubhglobaltrade.com',
    phoneViews: {
      [`${SHUBH_IMAGES}/website-home-ro-plants-gandhinagar.webp`]: {
        src: `${SHUBH_IMAGES}/website-home-mobile.webp`,
        alt: 'Shubh Global Trade home page on a phone, with Request a quote and Call us buttons',
        width: 780,
        height: 1180,
      },
    },
    views: [
      { label: 'Website', src: `${SHUBH_IMAGES}/website-home-ro-plants-gandhinagar.webp` },
      { label: 'Admin panel', src: `${SHUBH_IMAGES}/admin-dashboard-enquiries.webp` },
    ],
    // Each region keeps its buttons and lines of text whole. The editor shows the name and AI
    // writing fields (only the empty end of the input box is cut), and the search settings two page
    // titles in full.
    crops: {
      [`${SHUBH_IMAGES}/website-home-ro-plants-gandhinagar.webp`]: crop(60, 170, 560, 520),
      [`${SHUBH_IMAGES}/website-commercial-ro-product-page.webp`]: {
        ...crop(830, 170, 510, 590),
        keep: 850,
      },
      [`${SHUBH_IMAGES}/website-quote-request-form.webp`]: crop(60, 230, 730, 670),
      [`${SHUBH_IMAGES}/admin-dashboard-enquiries.webp`]: crop(276, 242, 414, 364),
      [`${SHUBH_IMAGES}/admin-enquiry-inbox.webp`]: crop(270, 10, 500, 390),
      [`${SHUBH_IMAGES}/admin-product-editor-live-preview.webp`]: crop(285, 190, 535, 210),
      [`${SHUBH_IMAGES}/admin-seo-settings.webp`]: crop(515, 170, 525, 218),
    },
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

/** The services a project used, by name. The listing and the study page both read this. */
export function getCaseStudyServices(study: CaseStudy): string {
  return study.relatedServices
    .flatMap(({ service, offeringIds }) => getOfferings(service, offeringIds))
    .map((offering) => offering.name)
    .join(', ');
}
