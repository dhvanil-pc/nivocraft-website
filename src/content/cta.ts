import { BOOKING_URL } from '@/config/business';
import { type CtaContent } from '@/types/content';

/** Site-wide call to action. One label everywhere, as agreed in planning. */
export const PRIMARY_CTA: CtaContent = {
  label: 'Book a Free Strategy Call',
  href: BOOKING_URL,
  variant: 'primary',
};
