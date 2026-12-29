/** Every public page, by path. Legal pages are listed apart because they stay out of search. */
export const PAGES = [
  '/',
  '/services/',
  '/services/ai-automation/',
  '/services/website-development/',
  '/services/ai-consulting/',
  '/industries/',
  '/industries/med-spas/',
  '/industries/hvac/',
  '/case-studies/',
  '/case-studies/lumen-aesthetics/',
  '/case-studies/nivocraft-website/',
  '/about/',
  '/contact/',
] as const;

export const LEGAL_PAGES = {
  '/privacy/': 'Privacy Policy',
  '/terms/': 'Terms & Conditions',
  '/cookie-policy/': 'Cookie Policy',
} as const;

export const BOOKING_URL = 'https://cal.com/nivocraft/discovery-call';
