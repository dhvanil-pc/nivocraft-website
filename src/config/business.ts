import { type SocialLink } from '@/types/content';

/** Reads an optional public env value; blank means "not verified yet". */
function optional(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * The Cal.com discovery call. Every booking button on the site uses this one link; on JavaScript
 * pages it opens in a dialog (see BookingDialog) and elsewhere it opens Cal.com in a new tab.
 */
export const BOOKING_URL = 'https://cal.com/nivocraft/discovery-call';

/**
 * Verified business contact details. Anything not set stays undefined and is
 * omitted from pages and structured data instead of being invented.
 */
export const BUSINESS = {
  email: optional(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? 'hello@nivocraft.com',
  phone: optional(process.env.NEXT_PUBLIC_CONTACT_PHONE),
} as const;

/** The founder's direct business email, shown on the About section. */
export const FOUNDER_EMAIL = 'dhvanil@nivocraft.com';

/** The founder's personal LinkedIn profile, shown on the About section. Blank hides the link. */
const founderLinkedIn = optional(process.env.NEXT_PUBLIC_FOUNDER_LINKEDIN_URL);
export const FOUNDER_LINKEDIN_URL = founderLinkedIn?.startsWith('https://')
  ? founderLinkedIn
  : undefined;

const SOCIAL_CANDIDATES: readonly { platform: SocialLink['platform']; url?: string }[] = [
  { platform: 'linkedin', url: optional(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
  { platform: 'instagram', url: optional(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
  { platform: 'x', url: optional(process.env.NEXT_PUBLIC_X_URL) },
  { platform: 'youtube', url: optional(process.env.NEXT_PUBLIC_YOUTUBE_URL) },
];

export const SOCIAL_LINKS: readonly SocialLink[] = SOCIAL_CANDIDATES.filter(
  (link): link is SocialLink => link.url !== undefined,
);
