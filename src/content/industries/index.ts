import { type IndustrySlug } from '@/config/routes';
import { type IndustryContent } from '@/types/content';

/**
 * Industry page registry. Add one file per industry (e.g. med-spas.ts) exporting
 * an IndustryContent object, then list it here. Only "published" entries get a
 * route, sitemap entry and structured data. Use the create-industry skill.
 */
const INDUSTRIES: readonly IndustryContent[] = [];

export function getPublishedIndustries(): readonly IndustryContent[] {
  return INDUSTRIES.filter((industry) => industry.status === 'published');
}

export function getIndustry(slug: IndustrySlug): IndustryContent | undefined {
  return getPublishedIndustries().find((industry) => industry.slug === slug);
}
