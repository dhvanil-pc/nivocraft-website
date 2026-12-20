import { type MetadataRoute } from 'next';

import { PUBLISHED_STATIC_ROUTES, ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { getPublishedIndustries } from '@/content/industries';
import { getPublishedServices } from '@/content/services';

/** Collects every indexable URL. Draft content and preview routes never appear. */
export function getSitemapEntries(): MetadataRoute.Sitemap {
  const paths = [
    ...PUBLISHED_STATIC_ROUTES,
    ...getPublishedIndustries()
      .filter((industry) => !industry.seo.noIndex)
      .map((industry) => ROUTES.industry(industry.slug)),
    ...getPublishedServices()
      .filter((service) => !service.seo.noIndex)
      .map((service) => ROUTES.service(service.slug)),
  ];

  return paths.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
