import { siteEnv } from './env';

/** Brand-level facts that do not change per page. Keep claims verified. */
export const SITE = {
  name: 'NivoCraft',
  url: siteEnv.url,
  locale: 'en_US',
  language: 'en-US',
  description:
    'NivoCraft is an AI automation agency that builds AI receptionists and workflow automation for U.S. service businesses, starting with med spas.',
  titleTemplate: '%s | NivoCraft',
  /** Site-wide social preview from src/app/opengraph-image.tsx; pages inherit it. */
  ogImage: {
    src: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'NivoCraft AI receptionist booking a med spa consultation after hours',
  },
  areaServed: 'US',
} as const;
