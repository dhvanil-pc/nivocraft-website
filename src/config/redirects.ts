import { ROUTES } from './routes';

/**
 * Permanent (308) redirects for renamed or moved URLs. Add an entry whenever a
 * published URL changes, so links and rankings carry over. Avoid chains.
 */
export interface RedirectRule {
  source: string;
  destination: string;
  permanent: boolean;
}

export const REDIRECTS: readonly RedirectRule[] = [
  { source: '/privacy-policy', destination: ROUTES.privacyPolicy, permanent: true },
  { source: '/terms-of-service', destination: ROUTES.termsAndConditions, permanent: true },
  // HVAC is no longer covered.
  { source: '/industries/hvac', destination: ROUTES.industries, permanent: true },
  { source: '/og/hvac.png', destination: '/og/default.png', permanent: true },
  // Case studies taken down in favor of the Shubh Global Trade client project.
  {
    source: '/case-studies/lumen-aesthetics',
    destination: ROUTES.caseStudy('shubh-global-trade'),
    permanent: true,
  },
  {
    source: '/case-studies/nivocraft-website',
    destination: ROUTES.caseStudy('shubh-global-trade'),
    permanent: true,
  },
];
