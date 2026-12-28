import { ROUTES } from '@/config/routes';
import { type AboutPageContent } from '@/types/sections';

import { PRIMARY_CTA } from './cta';
import { FOUNDER } from './founder';

/** Verified facts only: no team size, office, years in business or awards. */
export const ABOUT: AboutPageContent = {
  seo: {
    title: 'About Us: A Founder-Led Web and Automation Studio',
    description:
      'NivoCraft is a founder-led studio that builds websites and AI automation for U.S. service businesses. Meet Dhvanil Patel and see how we work.',
  },
  hero: {
    headline: [{ text: 'A small studio. ' }, { text: 'You talk to the builder.', accent: true }],
    description:
      'NivoCraft builds websites and AI automation for service businesses in the United States. It’s led by Dhvanil Patel, who plans, builds and supports the work.',
    primaryCta: PRIMARY_CTA,
    founder: FOUNDER,
  },
  story: {
    title: 'Who we are',
    paragraphs: [
      'NivoCraft is founder-led. When you book a call, you speak with Dhvanil. When you have a question halfway through the build, you ask Dhvanil. That keeps decisions quick and details from getting lost.',
      'We’re a young company, and we’d rather show our work than inflate it. That’s why our case studies say clearly whether a project is a demonstration, our own site or client work.',
    ],
  },
  mission: {
    title: 'Our mission',
    statement:
      'To give small service businesses the kind of website and systems that used to need a big budget and a technical team.',
  },
  services: {
    title: 'What we do',
    items: [
      {
        title: 'AI & Automation',
        description:
          'Receptionists, chatbots, booking, follow-up and CRM workflows that take care of routine work.',
        link: { label: 'See AI & automation', href: ROUTES.service('ai-automation') },
      },
      {
        title: 'Website Development',
        description:
          'New sites, redesigns, landing pages and web apps, plus the care they need after launch.',
        link: { label: 'See website development', href: ROUTES.service('website-development') },
      },
    ],
  },
  problems: {
    title: 'Problems we solve',
    description: 'If two or three of these sound like your week, we should talk.',
    items: [
      'Messages that wait until morning',
      'A website that undersells good work',
      'Leads nobody followed up with',
      'Empty slots from no-shows',
      'The same details typed into three tools',
      'Not knowing where customers come from',
    ],
  },
  approach: {
    title: 'Our approach',
    description: 'Three habits shape how we work.',
    items: [
      {
        title: 'Start with the problem',
        description:
          'We ask what’s costing you time or customers before we mention a tool. Sometimes the fix is smaller than you expected.',
      },
      {
        title: 'Build the smallest useful thing',
        description:
          'One good page or one working workflow beats a big plan that never ships. We add from there.',
      },
      {
        title: 'Test like a customer would',
        description:
          'We try the odd questions, the slow phone and the wrong button before your customers do.',
      },
    ],
  },
  howItWorks: {
    headline: [{ text: 'How we work' }],
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Listen',
        description: 'A free call about your business, not a sales pitch.',
      },
      {
        icon: 'FileText',
        title: 'Write it down',
        description: 'Scope, timeline and costs in one clear document.',
      },
      {
        icon: 'Layers',
        title: 'Build with you',
        description: 'Regular reviews in plain English. You approve before launch.',
      },
      {
        icon: 'KeyRound',
        title: 'Hand it over',
        description: 'Logins, a guide and the support we agreed on.',
      },
    ],
  },
  why: {
    title: 'Why choose NivoCraft',
    items: [
      {
        title: 'Websites and automation under one roof',
        description: 'Your form, calendar and CRM are planned as one system.',
      },
      {
        title: 'Direct access to the founder',
        description: 'No ticket queue and no hand-offs between departments.',
      },
      {
        title: 'Clear costs before you commit',
        description: 'Setup, monthly and third-party costs are listed separately.',
      },
      {
        title: 'Documentation you can use',
        description: 'So you can run it yourself or give it to someone else.',
      },
    ],
  },
  values: {
    title: 'What we hold ourselves to',
    items: [
      {
        title: 'Say what’s true',
        description: 'No invented results, no borrowed logos and no promises we can’t keep.',
      },
      {
        title: 'Keep people in charge',
        description: 'Automation supports your team. It doesn’t make the calls that need judgment.',
      },
      {
        title: 'Respect customer data',
        description: 'We use as little as possible and keep it where you can control it.',
      },
      {
        title: 'Make it easy to leave',
        description: 'You should stay because the work is good, not because you’re locked in.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Meet us first',
    headline: [{ text: 'Twenty minutes, ' }, { text: 'one honest answer', accent: true }],
    description:
      'Tell us about your business. If we can help, we’ll explain how. If we can’t, we’ll say that too.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, with no commitment.',
  },
};
