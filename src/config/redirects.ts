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
  // HVAC was removed from NivoCraft's positioning (January 2027). Its visitors were looking for
  // automation, so they land on the AI Automation service.
  {
    source: '/industries/hvac',
    destination: ROUTES.service('ai-automation'),
    permanent: true,
  },
  // With one featured industry the hub page only repeated the med spa page.
  {
    source: '/industries',
    destination: ROUTES.industry('med-spas'),
    permanent: true,
  },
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
