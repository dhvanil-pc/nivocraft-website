import { type ImageAsset } from '@/types/content';

/**
 * Social preview cards, drawn at build time by src/app/og/[name]/route.tsx. Text only: no
 * statistics, client names or results.
 */
export const OG_CARDS = {
  default: {
    label: 'Websites and AI automation',
    title: 'Websites that convert. Automation that saves time.',
  },
  'ai-automation': {
    label: 'AI & Automation',
    title: 'AI automation that handles the busywork.',
  },
  'website-development': {
    label: 'Website Development',
    title: 'A website that earns the next call.',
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
