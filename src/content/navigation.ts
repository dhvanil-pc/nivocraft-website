import { ROUTES } from '@/config/routes';
import { type NavigationContent } from '@/types/content';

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
    // Med spas is the one featured industry, so it gets a direct link instead of a menu.
    { label: 'Med Spas', href: ROUTES.industry('med-spas') },
    { label: 'Case Studies', href: ROUTES.caseStudies },
    { label: 'About Us', href: ROUTES.about },
  ],
  shortCta: 'Book a Call',
};
