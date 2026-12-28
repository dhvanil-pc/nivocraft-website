import { siteEnv } from './env';

/** Brand-level facts that do not change per page. Keep claims verified. */
export const SITE = {
  name: 'NivoCraft',
  url: siteEnv.url,
  locale: 'en_US',
  language: 'en-US',
  description:
    'NivoCraft builds websites and AI automation for U.S. service businesses, including med spas and HVAC companies.',
  titleTemplate: '%s | NivoCraft',
  areaServed: 'US',
} as const;
