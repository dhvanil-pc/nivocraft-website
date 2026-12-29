import { ROUTES } from '@/config/routes';

export interface SiteNavLink {
  label: string;
  href: string;
  /** One short line under the label in the menu. */
  note?: string;
}

export interface SiteNavItem extends SiteNavLink {
  children?: SiteNavLink[];
}

/** Header navigation for the redesigned site. Short top level, one call to action. */
export const SITE_NAV: SiteNavItem[] = [
  {
    label: 'Services',
    href: ROUTES.services,
    children: [
      {
        label: 'AI Automation',
        href: ROUTES.service('ai-automation'),
        note: 'Replies, booking, follow-up and record keeping that run on their own',
      },
      {
        label: 'Website Development',
        href: ROUTES.service('website-development'),
        note: 'Fast, clear websites built to bring in calls and bookings',
      },
      {
        label: 'AI Consulting',
        href: ROUTES.service('ai-consulting'),
        note: 'Straight advice on where AI fits before you spend on it',
      },
    ],
  },
  {
    label: 'Industries',
    href: ROUTES.industries,
    children: [
      {
        label: 'Med Spas',
        href: ROUTES.industry('med-spas'),
        note: 'Inquiries, consultations and rebooking',
      },
      {
        label: 'HVAC Companies',
        href: ROUTES.industry('hvac'),
        note: 'Service calls, estimates and maintenance plans',
      },
    ],
  },
  { label: 'Case Studies', href: ROUTES.caseStudies },
  { label: 'About', href: ROUTES.about },
  { label: 'Contact', href: ROUTES.contact },
];

export const FOOTER_TAGLINE =
  'NivoCraft is a founder-led studio building AI automation and websites, and giving practical AI advice, for U.S. service businesses.';
