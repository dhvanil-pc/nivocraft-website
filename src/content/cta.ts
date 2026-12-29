import { BOOKING_URL } from '@/config/business';
import { type CtaContent } from '@/types/content';

/** Site-wide call to action. One label everywhere, as agreed in planning. */
export const PRIMARY_CTA: CtaContent = {
  label: 'Book a Free Strategy Call',
  href: BOOKING_URL,
  variant: 'primary',
};

/**
 * Call to action for every redesigned page. The Med Spas page keeps PRIMARY_CTA unchanged.
 * Same Cal.com event (20 minutes), so bookings land in the same calendar.
 */
export const DISCOVERY_CTA: CtaContent = {
  label: 'Book a Discovery Call',
  href: BOOKING_URL,
  variant: 'primary',
};

/** Short line shown next to the discovery call button. */
export const DISCOVERY_NOTE = '20 minutes on video. No cost, no obligation.';
