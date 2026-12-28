import { FOUNDER_EMAIL, FOUNDER_LINKEDIN_URL } from '@/config/business';
import { type Founder } from '@/types/sections';

/** Verified founder details, shared by the home, about and med spa pages. */
export const FOUNDER: Founder = {
  name: 'Dhvanil Patel',
  role: 'Founder & Automation Developer',
  company: 'NivoCraft',
  photo: {
    src: '/images/about/founder.webp',
    alt: 'Portrait of Dhvanil Patel, founder of NivoCraft',
    width: 1254,
    height: 1254,
  },
  email: FOUNDER_EMAIL,
  // Set NEXT_PUBLIC_FOUNDER_LINKEDIN_URL to the founder's profile; the link renders only when it is set.
  linkedin: FOUNDER_LINKEDIN_URL ? { label: 'LinkedIn', href: FOUNDER_LINKEDIN_URL } : undefined,
};
