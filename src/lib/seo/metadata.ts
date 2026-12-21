import { type Metadata } from 'next';

import { siteEnv } from '@/config/env';
import { SITE } from '@/config/site';
import { type ImageAsset } from '@/types/content';

/** Root metadata shared by every page. Page metadata extends it via createMetadata. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | AI Receptionists and Automation for Med Spas`,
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

export interface PageMetadataInput {
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/industries/med-spas". Becomes the canonical URL. */
  path: string;
  image?: ImageAsset;
  noIndex?: boolean;
  /** Social sharing text, when it differs from the search title and description. */
  openGraph?: { title: string; description: string };
  twitterDescription?: string;
}

/** Builds unique, canonical page metadata. Use in every page's metadata export. */
export function createMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
  openGraph,
  twitterDescription,
}: PageMetadataInput): Metadata {
  const preview = image ?? SITE.ogImage;
  const images = [
    { url: preview.src, width: preview.width, height: preview.height, alt: preview.alt },
  ];

  return {
    title,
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
      // Every page inherits the site-wide opengraph-image, so the large card is the default.
      card: 'summary_large_image',
      title: openGraph?.title ?? title,
      description: twitterDescription ?? description,
      images: [preview.src],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
