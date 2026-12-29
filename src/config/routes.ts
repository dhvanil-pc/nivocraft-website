/**
 * Single source of truth for URLs. Never hard-code paths in components.
 * Paths end in a slash, matching `trailingSlash` in next.config.ts.
 */
export const INDUSTRY_SLUGS = ['med-spas', 'hvac'] as const;
export const SERVICE_SLUGS = ['ai-automation', 'website-development', 'ai-consulting'] as const;

export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const ROUTES = {
  home: '/',
  services: '/services/',
  industries: '/industries/',
  caseStudies: '/case-studies/',
  about: '/about/',
  contact: '/contact/',
  privacyPolicy: '/privacy/',
  termsAndConditions: '/terms/',
  cookiePolicy: '/cookie-policy/',
  contactApi: '/api/contact/',
  service: (slug: ServiceSlug, anchor?: string) =>
    `/services/${slug}/${anchor ? `#${anchor}` : ''}`,
  industry: (slug: IndustrySlug) => `/industries/${slug}/`,
  caseStudy: (slug: string) => `/case-studies/${slug}/`,
} as const;

/**
 * Indexable static pages for the sitemap. Service, industry and case study pages come from their
 * registries. The legal pages stay out until a lawyer has reviewed their text.
 */
export const PUBLISHED_STATIC_ROUTES: readonly string[] = [
  ROUTES.home,
  ROUTES.services,
  ROUTES.industries,
  ROUTES.caseStudies,
  ROUTES.about,
  ROUTES.contact,
];
