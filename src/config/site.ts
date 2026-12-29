import { siteEnv } from './env';

/** Brand-level facts that do not change per page. Keep claims verified. */
export const SITE = {
  name: 'NivoCraft',
  url: siteEnv.url,
  locale: 'en_US',
  language: 'en-US',
  description:
    'NivoCraft is a founder-led studio that builds AI automation and websites, and gives practical AI consulting, for U.S. service businesses such as med spas and HVAC companies.',
  titleTemplate: '%s | NivoCraft',
  areaServed: 'US',
} as const;
