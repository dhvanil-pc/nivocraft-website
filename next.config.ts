import type { NextConfig } from 'next';

import { REDIRECTS } from './src/config/redirects';
import { siteEnv } from './src/config/env';

// NEXT_PUBLIC_* values are read at build time. If they are missing on the build server, the
// site is built as noindex with localhost URLs, so say so loudly instead of failing quietly.
if (process.env.NODE_ENV === 'production' && !siteEnv.allowIndexing) {
  console.warn(
    `\n[seo] This build is NOT indexable (NEXT_PUBLIC_SITE_ENV="${siteEnv.environment}", NEXT_PUBLIC_SITE_URL="${siteEnv.url}").\n` +
      '[seo] For the live site set NEXT_PUBLIC_SITE_ENV=production and NEXT_PUBLIC_SITE_URL=https://yourdomain before building.\n',
  );
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    const rules = REDIRECTS.map(({ source, destination, permanent }) => ({
      source,
      destination,
      permanent,
    }));
    if (!siteEnv.allowIndexing) return rules;

    // One canonical host: send www to the apex domain so Google sees a single site.
    const { hostname, origin } = new URL(siteEnv.url);
    if (hostname.startsWith('www.')) return rules;
    return [
      ...rules,
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: `www.${hostname}` }],
        destination: `${origin}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    if (siteEnv.allowIndexing) {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ],
        },
      ];
    }
    // Belt and braces for non-production deployments: robots.txt and page metadata
    // already block indexing, and this header covers files and assets too.
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
