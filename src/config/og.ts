import { type ImageAsset } from '@/types/content';

/**
 * Social preview cards, drawn at build time by src/app/og/[name]/route.tsx. Text only: no
 * statistics, client names or results.
 */
export const OG_CARDS = {
  default: {
    label: 'Websites, AI automation and AI consulting',
    title: 'Websites that win trust. AI automation that cuts busywork.',
  },
  'ai-automation': {
    label: 'AI Automation',
    title: 'Reply, book and follow up without adding to your team’s day.',
  },
  'website-development': {
    label: 'Website Development',
    title: 'Fast, clear websites that bring in calls and bookings.',
  },
  'ai-consulting': {
    label: 'AI Consulting',
    title: 'Know where AI fits in your business before you spend on it.',
  },
  'med-spas': {
    label: 'For med spas',
    title: 'Turn after-hours inquiries into booked consultations.',
  },
  hvac: {
    label: 'For HVAC companies',
    title: 'Capture service requests while your techs are on the job.',
  },
} as const;

export type OgCard = keyof typeof OG_CARDS;

export function ogImage(card: OgCard): ImageAsset {
  const { label, title } = OG_CARDS[card];
  return { src: `/og/${card}.png`, width: 1200, height: 630, alt: `NivoCraft. ${label}: ${title}` };
}
