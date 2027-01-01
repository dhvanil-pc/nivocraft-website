import { ROUTES } from '@/config/routes';
import { type NavigationContent } from '@/types/content';

/** Header navigation: direct links, no menus. */
export const NAVIGATION: NavigationContent = {
  items: [
    { label: 'AI Automation', href: ROUTES.service('ai-automation') },
    { label: 'Websites', href: ROUTES.service('website-development') },
    { label: 'AI Consulting', href: ROUTES.service('ai-consulting') },
    { label: 'Med Spas', href: ROUTES.industry('med-spas') },
    { label: 'Work', href: ROUTES.caseStudies },
    { label: 'About', href: ROUTES.about },
  ],
  shortCta: 'Book a Call',
};
