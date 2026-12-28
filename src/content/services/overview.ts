import { ROUTES } from '@/config/routes';
import { type ServicesPageContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';

export const SERVICES_PAGE: ServicesPageContent = {
  seo: {
    title: 'Services: AI Automation and Website Development',
    description:
      'Compare NivoCraft’s two services, AI automation and website development, see what each includes and find out which one your business should start with.',
  },
  hero: {
    headline: [{ text: 'Everything we do, ' }, { text: 'in plain English', accent: true }],
    description:
      'We build websites and we automate the work around them. If you’re not sure what you need, start with the problem and we’ll point you to the right service.',
    primaryCta: PRIMARY_CTA,
  },
  problems: {
    headline: [{ text: 'Start with ' }, { text: 'what’s going wrong', accent: true }],
    items: [
      {
        problem: '“People visit our site but nobody calls.”',
        effect: 'The page may be unclear, slow or missing an obvious next step.',
        fix: {
          label: 'Website Audit',
          href: ROUTES.service('website-development', 'website-audit'),
        },
      },
      {
        problem: '“We miss messages when we’re busy.”',
        effect: 'A quick, useful reply keeps the conversation going until someone is free.',
        fix: { label: 'AI Receptionist', href: ROUTES.service('ai-automation', 'ai-receptionist') },
      },
      {
        problem: '“Our website is embarrassing.”',
        effect: 'A redesign brings it in line with the quality of your work.',
        fix: {
          label: 'Website Redesign',
          href: ROUTES.service('website-development', 'website-redesign'),
        },
      },
      {
        problem: '“Customers don’t show up.”',
        effect: 'Reminders people can answer, plus an easy way to pick a new time.',
        fix: {
          label: 'Appointment Automation',
          href: ROUTES.service('ai-automation', 'appointment-automation'),
        },
      },
      {
        problem: '“We’re paying for ads and can’t tell what works.”',
        effect: 'One focused page per offer makes the answer much easier to see.',
        fix: {
          label: 'Landing Pages',
          href: ROUTES.service('website-development', 'landing-pages'),
        },
      },
      {
        problem: '“Half my day is copying and pasting.”',
        effect: 'Repeat steps between tools can usually run on their own.',
        fix: {
          label: 'Workflow Automation',
          href: ROUTES.service('ai-automation', 'workflow-automation'),
        },
      },
    ],
  },
  catalog: {
    headline: [{ text: 'The full ' }, { text: 'service list', accent: true }],
    lanes: [
      {
        slug: 'ai-automation',
        benefit: 'Best when inquiries, bookings or admin take more hours than you have.',
        linkLabel: 'See AI & automation in detail',
      },
      {
        slug: 'website-development',
        benefit: 'Best when your site is missing, dated, slow or not bringing in work.',
        linkLabel: 'See website development in detail',
      },
    ],
  },
  together: {
    headline: [{ text: 'Better together, ' }, { text: 'but never required', accent: true }],
    description:
      'Because we build both, your website and your automation can share the same forms, calendar and customer records.',
    disclosure: 'How the pieces connect',
    steps: [
      {
        time: 'Website',
        icon: 'AppWindow',
        title: 'Brings people in',
        description: 'Clear pages answer questions and lead to one next step.',
      },
      {
        time: 'Form or chat',
        icon: 'FormInput',
        title: 'Captures the request',
        description: 'You learn who it is, what they need and how to reach them.',
      },
      {
        time: 'Automation',
        icon: 'Workflow',
        title: 'Replies and books',
        description: 'The person gets an answer and open times without waiting.',
      },
      {
        time: 'Your team',
        icon: 'Users',
        title: 'Does the real work',
        description: 'You start the day with appointments, not an inbox to dig through.',
      },
    ],
  },
  useCases: {
    headline: [{ text: 'Common ' }, { text: 'starting points', accent: true }],
    items: [
      {
        title: 'New business',
        when: 'You have a name, a phone number and not much else online.',
        then: 'Start with a business website and a simple booking or quote form. Add automation when volume grows.',
      },
      {
        title: 'Busy office',
        when: 'Your site is fine, but replies and follow-ups fall behind.',
        then: 'Keep the site. Add an AI receptionist and follow-up around it.',
      },
      {
        title: 'Seasonal rush',
        when: 'Two months a year, you can’t keep up with requests.',
        then: 'Use a landing page for the season and automation to sort, book and remind.',
      },
      {
        title: 'Growing team',
        when: 'Information lives in spreadsheets, inboxes and one person’s head.',
        then: 'Build a small web app or connect your CRM so everyone sees the same thing.',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'Working with us',
    headline: [{ text: 'One process, ' }, { text: 'whichever you choose', accent: true }],
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Free strategy call',
        description: '20 minutes on your business, your goals and what’s in the way.',
      },
      {
        icon: 'FileText',
        title: 'Written proposal',
        description: 'Scope, timeline and every cost, so you can compare and decide.',
      },
      {
        icon: 'Layers',
        title: 'Build in stages',
        description: 'You review as we go. Nothing goes live until you approve it.',
      },
      {
        icon: 'LifeBuoy',
        title: 'Handover and support',
        description: 'A guide, the logins and the support we agreed on.',
      },
    ],
  },
  caseStudies: {
    headline: [{ text: 'One example ' }, { text: 'of each', accent: true }],
    slugs: ['lumen-aesthetics', 'nivocraft-website'],
  },
  faq: {
    headline: [{ text: 'Choosing ' }, { text: 'a service', accent: true }],
    ctaPrompt: 'Still not sure which one fits?',
    ctaLabel: 'Help Me Choose',
    items: [
      {
        question: 'Which service should I start with?',
        answer:
          'If people can’t find you, don’t understand your site or can’t contact you easily, start with the website. If you get plenty of inquiries but can’t keep up, start with automation. If you’re unsure, we’ll help you decide on the call.',
      },
      {
        question: 'Can you automate things if someone else built my website?',
        answer:
          'Usually. We may need access to your forms, or to add a small piece of code. We’ll check your setup first and work with your current developer if you have one.',
      },
      {
        question: 'Do you offer SEO or advertising as a service?',
        answer:
          'We don’t run ad campaigns or sell ongoing SEO. Every website we build includes a solid search setup: clear structure, titles, descriptions, speed and a sitemap.',
      },
      {
        question: 'What does a proposal include?',
        answer:
          'What we’ll build, what it connects to, who does what, the timeline, setup cost, ongoing cost and any third-party fees. If something isn’t included, it says so.',
      },
      {
        question: 'Can we add the other service later?',
        answer:
          'Yes. We build websites so automation can be added, and we build automation so it can move to a new site. You don’t need to decide everything now.',
      },
      {
        question: 'What if you’re not the right fit?',
        answer:
          'We’ll tell you. If an off-the-shelf tool does the job or the timing is wrong, you’ll hear that on the call instead of in month three.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Not sure where to start?',
    headline: [
      { text: 'Describe the problem. ' },
      { text: 'We’ll suggest the fix.', accent: true },
    ],
    description:
      'You don’t need to pick a service before you talk to us. Tell us what’s slowing you down and we’ll go from there.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, 20 minutes, no commitment.',
  },
};
