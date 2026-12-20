import type { NextConfig } from 'next';

import { REDIRECTS } from './src/config/redirects';
import { siteEnv } from './src/config/env';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return REDIRECTS.map(({ source, destination, permanent }) => ({
      source,
      destination,
      permanent,
    }));
  },
  async headers() {
    if (siteEnv.allowIndexing) return [];
    // Belt and braces for non-production deployments: robots.txt and page metadata
    // already block indexing, and this header covers files and assets too.
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
