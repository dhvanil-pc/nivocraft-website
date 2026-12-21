import { BUSINESS, SOCIAL_LINKS } from '@/config/business';
import { BRAND } from '@/config/brand';
import { SITE } from '@/config/site';

/**
 * Schema.org JSON-LD builders. Only emit fields backed by verified business
 * data; never add ratings, reviews, prices or addresses that are not real.
 */
type JsonLdValue = string | number | boolean | null | JsonLdObject | JsonLdValue[];
export interface JsonLdObject {
  [key: string]: JsonLdValue | undefined;
}

const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

export function organizationJsonLd(): JsonLdObject {
  const contactPoint =
    BUSINESS.email || BUSINESS.phone
      ? {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: BUSINESS.email,
          telephone: BUSINESS.phone,
          areaServed: SITE.areaServed,
          availableLanguage: 'English',
        }
      : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    logo: absoluteUrl(BRAND.iconRound.src),
    sameAs: SOCIAL_LINKS.length > 0 ? SOCIAL_LINKS.map((link) => link.url) : undefined,
    contactPoint,
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.language,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export interface ServiceJsonLdInput {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}

export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
}: ServiceJsonLdInput): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    serviceType,
    areaServed: { '@type': 'Country', name: 'United States' },
    provider: { '@id': ORGANIZATION_ID },
  };
}

export interface PersonJsonLdInput {
  name: string;
  jobTitle: string;
  /** Verified profile URLs only. */
  sameAs?: readonly string[];
}

export function personJsonLd({ name, jobTitle, sameAs }: PersonJsonLdInput): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    worksFor: { '@id': ORGANIZATION_ID },
    sameAs: sameAs && sameAs.length > 0 ? [...sameAs] : undefined,
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: readonly BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Serialises JSON-LD safely for inline <script> tags. */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
