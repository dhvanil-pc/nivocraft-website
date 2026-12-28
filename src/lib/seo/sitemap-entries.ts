import { type MetadataRoute } from 'next';

import { PUBLISHED_STATIC_ROUTES, ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { getPublishedIndustries } from '@/content/industries';
import { getPublishedServices } from '@/content/services';

/** Collects every indexable URL. Drafts, legal pages under review and previews never appear. */
export function getSitemapEntries(): MetadataRoute.Sitemap {
  const paths = [
    ...PUBLISHED_STATIC_ROUTES,
    ...getPublishedServices().map(({ slug }) => ROUTES.service(slug)),
    ...getPublishedIndustries().map(({ slug }) => ROUTES.industry(slug)),
    ...getPublishedCaseStudies()
      .filter(({ seo }) => !seo.noIndex)
      .map(({ slug }) => ROUTES.caseStudy(slug)),
  ];

  return paths.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
