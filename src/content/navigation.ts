import { type NavigationContent } from '@/types/content';

import { PRIMARY_CTA } from './cta';

/**
 * Header navigation for the med spa landing page (approved menu order).
 * Anchors point to section ids on the landing page.
 */
export const NAVIGATION: NavigationContent = {
  primary: [
    { label: 'Solutions', href: '#solutions' },
    // Demo section hidden for now.
    // { label: 'Demo', href: '#demo' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'About', href: '#about-nivocraft' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: PRIMARY_CTA,
};
