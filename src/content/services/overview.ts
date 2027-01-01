import { ROUTES } from '@/config/routes';
import { type ServicesPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

export const SERVICES_PAGE: ServicesPageContent = {
  seo: {
    title: 'Services: AI Automation, Websites & Consulting',
    description:
      'Compare NivoCraft’s services for U.S. service businesses: AI automation, website development and AI consulting. See what each includes and where to start.',
  },
  hero: {
    headline: [
      { text: 'Websites, AI automation and AI consulting ' },
      { text: 'for service businesses', accent: true },
    ],
    description:
      'Three separate services: a better website, less routine work or clear advice on AI. Not sure which you need? We’ll work it out on the discovery call.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'Compare the Three', href: '#compare' },
  },
  catalog: {
    eyebrow: 'Our services',
    headline: [{ text: 'What we do, ' }, { text: 'and everything in it', accent: true }],
    lanes: [
      {
        slug: 'ai-automation',
        title: 'AI Automation',
        benefit: 'You get working workflows',
        description:
          'We build systems that handle routine work: replies, booking, reminders, follow-up, CRM updates, internal workflows and simple reports.',
      },
      {
        slug: 'website-development',
        title: 'Website Development',
        benefit: 'You get a live website',
        description:
          'We plan, write, design and build fast websites, redesigns, landing pages and admin panels, and can care for them after launch.',
      },
      {
        slug: 'ai-consulting',
        title: 'AI Consulting',
        benefit: 'You get a written plan',
        description:
          'We review how your business runs and tell you where AI is worth it, which tools to use and what to do first.',
      },
    ],
  },
  compare: {
    eyebrow: 'Side by side',
    headline: [{ text: 'Which one fits ' }, { text: 'your situation', accent: true }],
    caption: 'Comparison of NivoCraft services',
    columns: [
      { label: 'AI Automation', href: ROUTES.service('ai-automation') },
      { label: 'Website Development', href: ROUTES.service('website-development') },
      { label: 'AI Consulting', href: ROUTES.service('ai-consulting') },
    ],
    rows: [
      {
        label: 'Start here if',
        cells: [
          'Replies, reminders, data entry or reports take too much of your team’s time',
          'People can’t find you, or what they find doesn’t convince them',
          'You know AI could help but not where, or you’re comparing quotes',
        ],
      },
      {
        label: 'What you get',
        cells: [
          'Tested workflows connected to your channels, calendar and CRM',
          'A fast, mobile-friendly website you own, with on-page SEO in place',
          'A written review, ranked opportunities, a tool shortlist and a first step',
        ],
      },
      {
        label: 'Your time needed',
        cells: [
          'A mapping session, message approvals and a launch check',
          'Content input, two review rounds and a launch check',
          'An interview, access to how things work today and a review meeting',
        ],
      },
      {
        label: 'After it’s done',
        cells: [
          'Optional monitoring and improvements',
          'Optional updates and care',
          'Build it with us, with someone else or on your own',
        ],
      },
    ],
  },
  together: {
    eyebrow: 'How they connect',
    headline: [{ text: 'How the services ' }, { text: 'work together', accent: true }],
    description: 'Each one stands on its own. Combine them only when it helps.',
    items: [
      {
        icon: 'ClipboardList',
        title: 'Advice first, then a build',
        description:
          'A consulting review can end with one clear automation worth building. You can hire us for it, or take the plan elsewhere.',
      },
      {
        icon: 'Link2',
        title: 'Connected only if you want it',
        description:
          'A website or an automation can be built on its own. If you want your forms, calendar or CRM connected, we can plan that too.',
      },
      {
        icon: 'UserCheck',
        title: 'One contact accountable',
        description:
          'Whatever the mix, one person owns your project from the first call to handover.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    headline: [{ text: 'Questions about ' }, { text: 'our services', accent: true }],
    ctaPrompt: 'Still not sure which one fits?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'Can I hire you for just one service?',
        answer:
          'Yes. Each service stands on its own. Starting with one small project is a sensible way to see how we work before committing to more.',
      },
      {
        question: 'What’s the difference between AI consulting and AI automation?',
        answer:
          'Consulting is advice and planning: you get a written review of where AI fits and what to do first. Automation is the build: we set up working systems connected to your tools. You can buy consulting without ever hiring us to build.',
      },
      {
        question: 'Do you work with businesses outside med spas and HVAC?',
        answer:
          'Often, yes, if you’re a U.S. service business that depends on calls, inquiries or appointments. Tell us about your business on the discovery call and we’ll tell you whether we’re a good fit.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Not sure ' }, { text: 'where to start?', accent: true }],
    description:
      'Book 20 minutes. Tell us what’s getting in the way, and we’ll suggest the smallest useful first step.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
