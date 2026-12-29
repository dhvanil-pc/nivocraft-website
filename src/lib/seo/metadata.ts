import { type Metadata } from 'next';

import { siteEnv } from '@/config/env';
import { type OgCard, ogImage } from '@/config/og';
import { ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { type SeoMeta } from '@/types/content';

/** Root metadata shared by every page. Page metadata extends it via createMetadata. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | AI Automation, Websites & AI Consulting`,
    template: SITE.titleTemplate,
  },
  description: SITE.description,
  applicationName: SITE.name,
  robots: siteEnv.allowIndexing
    ? { index: true, follow: true, 'max-image-preview': 'large' }
    : { index: false, follow: false },
  authors: [{ name: SITE.name }],
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: 'website' },
  twitter: { card: 'summary_large_image' },
  // Google Search Console HTML-tag verification; the value is public by design.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

export interface PageMetadataInput extends SeoMeta {
  /** Path from ROUTES, e.g. "/industries/med-spas/". Becomes the canonical URL. */
  path: string;
  /** Social preview card. */
  card?: OgCard;
}

/** Builds unique, canonical page metadata. Use in every page's metadata export. */
export function createMetadata({
  title,
  description,
  path,
  card = 'default',
  noIndex = false,
  openGraph,
  twitterDescription,
}: PageMetadataInput): Metadata {
  const { src, width, height, alt } = ogImage(card);
  const images = [{ url: src, width, height, alt }];

  return {
    // Next.js applies the root title template to nested routes only, so the home page adds it here.
    title: path === ROUTES.home ? { absolute: SITE.titleTemplate.replace('%s', title) } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: openGraph?.title ?? title,
      description: openGraph?.description ?? description,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: openGraph?.title ?? title,
      description: twitterDescription ?? openGraph?.description ?? description,
      images,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
