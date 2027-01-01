import { ROUTES } from '@/config/routes';
import { type FooterContent } from '@/types/content';

import { COOKIE_POLICY, PRIVACY_POLICY, TERMS_AND_CONDITIONS } from './legal';

/** Footer links. Only list pages that exist. */
export const FOOTER: FooterContent = {
  description:
    'Websites and AI automation for U.S. service businesses, built around the tools your team already uses.',
  groups: [
    {
      title: 'Services',
      links: [
        { label: 'AI Automation', href: ROUTES.service('ai-automation') },
        { label: 'Websites', href: ROUTES.service('website-development') },
        { label: 'AI Consulting', href: ROUTES.service('ai-consulting') },
        { label: 'All services', href: ROUTES.services },
      ],
    },
    {
      title: 'Company',
      booking: true,
      links: [
        { label: 'Med Spas', href: ROUTES.industry('med-spas') },
        { label: 'Work', href: ROUTES.caseStudies },
        { label: 'About', href: ROUTES.about },
        { label: 'Contact', href: ROUTES.contact },
      ],
    },
    {
      title: 'Legal',
      links: [PRIVACY_POLICY, TERMS_AND_CONDITIONS, COOKIE_POLICY].map(({ title, path }) => ({
        label: title,
        href: path,
      })),
    },
  ],
};
