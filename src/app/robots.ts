import { type MetadataRoute } from 'next';

import { siteEnv } from '@/config/env';
import { SITE } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  if (!siteEnv.allowIndexing) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/preview/', '/api/'] },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
