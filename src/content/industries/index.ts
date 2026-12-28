import { INDUSTRY_SLUGS, type IndustrySlug } from '@/config/routes';
import { type IndustryEntry } from '@/types/content';

/**
 * Industries NivoCraft serves: the one list behind the menu, footer, hub page and sitemap. To add
 * one, add its slug in src/config/routes.ts, an entry here, a content file and a route.
 */
const INDUSTRIES: Record<IndustrySlug, IndustryEntry> = {
  'med-spas': {
    slug: 'med-spas',
    name: 'Med Spas',
    summary: 'Turn after-hours inquiries into booked consultations',
    icon: 'Sparkles',
    status: 'published',
  },
  hvac: {
    slug: 'hvac',
    name: 'HVAC',
    summary: 'Capture service requests while your techs are on the job',
    icon: 'AirVent',
    status: 'published',
  },
};

export function getPublishedIndustries(): readonly IndustryEntry[] {
  return INDUSTRY_SLUGS.map((slug) => INDUSTRIES[slug]).filter(
    ({ status }) => status === 'published',
  );
}

export function getIndustry(slug: IndustrySlug): IndustryEntry {
  return INDUSTRIES[slug];
}
