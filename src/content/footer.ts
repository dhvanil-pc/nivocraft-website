import { ROUTES } from '@/config/routes';
import { type FooterContent } from '@/types/content';

import { PRIMARY_CTA } from './cta';
import { getPublishedIndustries } from './industries';
import { PRIVACY_POLICY, TERMS_AND_CONDITIONS } from './legal';
import { getPublishedServices } from './services';

/** Footer links. Only list pages that exist. The cookie policy is linked from the privacy policy. */
export const FOOTER: FooterContent = {
  description:
    'Websites and AI automation for U.S. service businesses, built around the tools your team already uses.',
  groups: [
    {
      title: 'Services',
      links: [
        ...getPublishedServices().map(({ name, slug }) => ({
          label: name,
          href: ROUTES.service(slug),
        })),
        { label: 'All Services', href: ROUTES.services },
      ],
    },
    {
      title: 'Industries',
      links: getPublishedIndustries().map(({ name, slug }) => ({
        label: name,
        href: ROUTES.industry(slug),
      })),
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: ROUTES.about },
        { label: 'Case Studies', href: ROUTES.caseStudies },
        { label: 'Contact Us', href: ROUTES.contact },
        { label: PRIMARY_CTA.label, href: PRIMARY_CTA.href },
      ],
    },
    {
      title: 'Legal',
      links: [PRIVACY_POLICY, TERMS_AND_CONDITIONS].map(({ title, path }) => ({
        label: title,
        href: path,
      })),
    },
  ],
};
