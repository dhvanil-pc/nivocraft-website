import { type ServicesIndexContent } from '@/types/pages/lane-c';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

export const SERVICES_PAGE: ServicesIndexContent = {
  seo: {
    title: 'Services: AI Automation, Websites & Consulting',
    description:
      'Compare NivoCraft’s services for U.S. service businesses: AI automation, website development and AI consulting. See what each includes and where to start.',
  },
  hero: {
    headline: [{ text: 'Websites, AI automation and AI consulting for service businesses' }],
    description:
      'Three separate services: a better website, less routine work or clear advice on AI. Not sure which you need? We’ll work it out on the discovery call.',
  },
  catalog: {
    label: 'Our services',
    chooseHeadline: 'Which to start with',
    rows: [
      {
        slug: 'ai-automation',
        title: 'AI Automation',
        description:
          'We build systems that handle routine work: replies, booking, reminders, follow-up, CRM updates, internal workflows and simple reports.',
        startIf: 'Replies, reminders, data entry or reports take too much of your team’s time',
        receive: 'Tested workflows connected to your channels, calendar and CRM',
        yourTime: 'A mapping session, message approvals and a launch check',
        afterwards: 'Optional monitoring and improvements',
      },
      {
        slug: 'website-development',
        title: 'Website Development',
        description:
          'We plan, write, design and build fast websites, redesigns, landing pages and admin panels, and can care for them after launch.',
        startIf: 'People can’t find you, or what they find doesn’t convince them',
        receive: 'A fast, mobile-friendly website you own, with on-page SEO in place',
        yourTime: 'Content input, two review rounds and a launch check',
        afterwards: 'Optional updates and care',
      },
      {
        slug: 'ai-consulting',
        title: 'AI Consulting',
        description:
          'We review how your business runs and tell you where AI is worth it, which tools to use and what to do first.',
        startIf: 'You know AI could help but not where, or you’re comparing quotes',
        receive: 'A written review, ranked opportunities, a tool shortlist and a first step',
        yourTime: 'An interview, access to how things work today and a review meeting',
        afterwards: 'Build it with us, with someone else or on your own',
      },
    ],
    combine:
      'Each service stands on its own, and you can combine them if it helps. A consulting review can end with one automation worth building, which you can hire us for or take elsewhere. If you want your website’s forms, calendar or CRM connected, we can plan that too.',
  },
  faq: {
    headline: [{ text: 'Questions about our services' }],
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
        question: 'Do you work with businesses other than med spas?',
        answer:
          'Often, yes, if you’re a U.S. service business that depends on calls, inquiries or appointments. Tell us about your business on the discovery call and we’ll tell you whether we’re a good fit.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Start with a 20-minute call' }],
    description:
      'Book 20 minutes. Tell us what’s getting in the way, and we’ll suggest the smallest useful first step.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
