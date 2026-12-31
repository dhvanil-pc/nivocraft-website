import { type CaseStudy } from '@/types/content';

import { LUMEN_AESTHETICS } from './lumen-aesthetics';
import { NIVOCRAFT_WEBSITE } from './nivocraft-website';
import { SHUBH_GLOBAL_TRADE } from './shubh-global-trade';

/** Case study registry. Drafts stay out of every page, menu, sitemap and build output. */
const CASE_STUDIES: readonly CaseStudy[] = [
  SHUBH_GLOBAL_TRADE,
  LUMEN_AESTHETICS,
  NIVOCRAFT_WEBSITE,
];

export function getPublishedCaseStudies(): readonly CaseStudy[] {
  return CASE_STUDIES.filter(({ status }) => status === 'published');
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getPublishedCaseStudies().find((study) => study.slug === slug);
}

/** Published studies by slug, in the order asked for. Drafts are skipped. */
export function getCaseStudies(slugs: readonly string[]): CaseStudy[] {
  return slugs.map(getCaseStudy).filter((study) => study !== undefined);
}
