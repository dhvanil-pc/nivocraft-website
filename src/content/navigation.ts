import { ROUTES } from '@/config/routes';
import { type NavigationContent } from '@/types/content';

import { PRIMARY_CTA } from './cta';
import { getPublishedIndustries } from './industries';
import { getPublishedServices } from './services';

/** Header navigation, built from the service and industry catalogs so menus never drift. */
export const NAVIGATION: NavigationContent = {
  items: [
    {
      label: 'Services',
      basePath: ROUTES.services,
      columns: getPublishedServices().map((service) => ({
        title: service.name,
        href: ROUTES.service(service.slug),
        links: service.offerings.map((offering) => ({
          label: offering.name,
          href: ROUTES.service(service.slug, offering.id),
          icon: offering.icon,
        })),
      })),
      footer: { label: 'View all services', href: ROUTES.services },
    },
    {
      label: 'Industries',
      basePath: ROUTES.industries,
      columns: [
        {
          links: getPublishedIndustries().map((industry) => ({
            label: industry.name,
            href: ROUTES.industry(industry.slug),
            icon: industry.icon,
            description: industry.summary,
          })),
        },
      ],
      footer: { label: 'View all industries', href: ROUTES.industries },
    },
    { label: 'Case Studies', href: ROUTES.caseStudies },
    { label: 'About Us', href: ROUTES.about },
  ],
  cta: PRIMARY_CTA,
  shortCta: 'Book a Call',
};
