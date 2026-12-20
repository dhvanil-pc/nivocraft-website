/**
 * Single source of truth for URLs. Never hard-code paths in components.
 * Industry and service slugs are lowercase kebab-case and plural for industries.
 */
export const INDUSTRY_SLUGS = ['med-spas', 'hvac', 'construction'] as const;
export const SERVICE_SLUGS = [
  'ai-receptionist',
  'voice-agents',
  'lead-generation',
  'workflow-automation',
] as const;

export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const ROUTES = {
  home: '/',
  about: '/about',
  contact: '/contact',
  privacyPolicy: '/privacy-policy',
  termsOfService: '/terms-of-service',
  cookiePolicy: '/cookie-policy',
  industry: (slug: IndustrySlug) => `/industries/${slug}`,
  service: (slug: ServiceSlug) => `/services/${slug}`,
} as const;

/**
 * Indexable static pages for the sitemap. Add a route only once its real page ships.
 * The legal pages stay out until a lawyer has reviewed their text.
 */
export const PUBLISHED_STATIC_ROUTES: readonly string[] = [ROUTES.home];
