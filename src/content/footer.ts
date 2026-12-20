import { solutionId } from '@/lib/utils/solution-id';
import { type FooterContent } from '@/types/content';

import { HOME } from './home';
import { COOKIE_POLICY, PRIVACY_POLICY, TERMS_OF_SERVICE } from './legal';

/** Shorter names for solution titles that are too long for a footer column. */
const SHORT_LABELS: Partial<Record<string, string>> = {
  'Appointment reminders': 'Reminders',
  'No-show and rebooking recovery': 'No-show recovery',
  'CRM sync and staff handoff': 'CRM and staff handoff',
};

/**
 * Footer links. Only list sections and pages that exist.
 * The booking button sits directly above the footer, so it is not repeated here.
 */
export const FOOTER: FooterContent = {
  // Names no industry, so the footer also fits future industry pages.
  description:
    'Custom AI automation for U.S. businesses, built around the tools your team already uses.',
  groups: [
    {
      title: 'Solutions',
      links: HOME.solutions.tabs.map(({ title }) => ({
        label: SHORT_LABELS[title] ?? title,
        href: `#${solutionId(title)}`,
      })),
    },
    {
      title: 'Explore',
      links: [
        { label: 'Challenges', href: '#challenges' },
        { label: 'Demo', href: '#demo' },
        { label: 'Before and after', href: '#before-after' },
        { label: 'How it works', href: '#how-it-works' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '#about-nivocraft' },
        { label: 'Security', href: '#data-security' },
        { label: 'FAQ', href: '#faq' },
        // The booking section is the way to get in touch until a contact page exists.
        { label: 'Contact', href: '#book-call' },
      ],
    },
  ],
  legal: [PRIVACY_POLICY, TERMS_OF_SERVICE, COOKIE_POLICY].map(({ title, path }) => ({
    label: title,
    href: path,
  })),
};
