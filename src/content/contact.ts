import { type SeoMeta } from '@/types/content';
import { type ContactServiceId } from '@/lib/contact/schema';

export const CONTACT = {
  seo: {
    title: 'Contact NivoCraft or Book a Discovery Call',
    description:
      'Contact NivoCraft about AI automation, a website or AI consulting, or book a free 20-minute discovery call. You’ll hear back from the founder directly.',
  } satisfies SeoMeta,
  hero: {
    label: 'Contact',
    title: 'Tell us what you’re working on',
    headline: [{ text: 'Tell us ' }, { text: 'what you’re working on', accent: true }],
    description:
      'Write to us or pick a time to talk. Either way, you’ll hear from Dhvanil, the founder.',
  },
  form: {
    title: 'Send a message',
    note: 'Please don’t include patient, medical or payment details.',
    submit: 'Send Message',
    services: [
      { id: 'ai-automation', label: 'AI Automation' },
      { id: 'website-development', label: 'Website Development' },
      { id: 'ai-consulting', label: 'AI Consulting' },
      { id: 'both', label: 'More than one' },
      { id: 'not-sure', label: 'Not sure yet' },
    ] satisfies { id: ContactServiceId; label: string }[],
  },
  booking: {
    title: 'Prefer to talk?',
    description: 'Book a free 20-minute discovery call at a time that suits you.',
    points: [
      'We look at your website, inquiries or workflow together',
      'You leave with clear next steps',
      'There’s no obligation to hire us',
    ],
  },
  next: {
    title: 'What happens after you write',
    items: [
      'We read your message and look at your website if you shared it.',
      'We reply by email with an answer, a question or a suggested time to talk.',
      'If we’re not the right fit, we’ll tell you.',
    ],
  },
};
