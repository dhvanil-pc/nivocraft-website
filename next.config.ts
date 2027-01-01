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

/**
 * Sent with every response. The content policy limits framing, form targets, plugins and the base
 * URL; it leaves scripts alone because the Cal.com booking pop-up loads its own from app.cal.com.
 */
const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Content-Security-Policy',
    value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Optimized images change only with a new file name, so cache them for 31 days.
    minimumCacheTTL: 2678400,
  },
  experimental: {
    // Group CSS per route by cost instead of merging everything shared, which keeps each page's
    // render-blocking CSS small.
    cssChunking: 'graph',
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
    const headers = [...SECURITY_HEADERS];
    if (siteEnv.allowIndexing) {
      // One year on the live domain only. Subdomains are left out: they may not all use HTTPS.
      headers.push({ key: 'Strict-Transport-Security', value: 'max-age=31536000' });
    } else {
      // Belt and braces for non-production deployments: robots.txt and page metadata
      // already block indexing, and this header covers files and assets too.
      headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    }
    return [{ source: '/:path*', headers }];
  },
};

export default nextConfig;
