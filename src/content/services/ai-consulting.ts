import { ROUTES } from '@/config/routes';
import { type ConsultingPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

/**
 * Four offers, confirmed by the owner on December 30, 2026. No prices or promised results. Offer
 * ids are anchors that the menus link to, so keep them stable.
 */
export const AI_CONSULTING: ConsultingPageContent = {
  seo: {
    title: 'AI Consulting for Small Businesses',
    description:
      'Practical AI consulting for U.S. service businesses: an AI opportunity review, a written roadmap, tool selection and clear advice on what to skip.',
    openGraph: {
      title: 'AI Consulting for Small Businesses | NivoCraft',
      description: 'Know where AI fits in your business before you spend on it.',
    },
  },
  service: { name: 'AI consulting services', type: 'AI consulting and AI strategy' },
  hero: {
    eyebrow: 'For small service businesses',
    headline: [
      { text: 'Know where AI fits in your business ' },
      { text: 'before you spend on it', accent: true },
    ],
    description:
      'Practical AI consulting for small service businesses. We look at how your business actually runs, then tell you in writing where AI can save time or win customers, which tools are worth it, and what to leave alone.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'See the Four Offers', href: '#engagements' },
  },
  questions: {
    title: 'Questions we help you answer',
    items: [
      'Where is my team losing the most time each week?',
      'Which tasks could AI handle safely, and which shouldn’t it touch?',
      'Is the AI feature my software vendor is selling worth the price?',
      'What should we try first, and how will we know it worked?',
      'What do we need in place for customer data and privacy?',
    ],
  },
  problems: {
    eyebrow: 'Sound familiar?',
    headline: [{ text: 'Reasons to ' }, { text: 'get advice first', accent: true }],
    items: [
      {
        icon: 'FileText',
        problem: 'Every vendor now sells AI',
        detail: 'Quotes and demos are hard to compare, and nobody explains the running costs.',
        fix: 'We compare your options side by side, with costs and trade-offs in plain English.',
      },
      {
        icon: 'Users',
        problem: 'Staff use AI tools with no plan',
        detail: 'Some of it helps, some of it shouldn’t touch customer information.',
        fix: 'We write simple guidelines and show your team where AI is genuinely useful.',
      },
      {
        icon: 'Hourglass',
        problem: 'Software that never gets used',
        detail: 'A failed software project costs money and your team’s patience.',
        fix: 'We start with one small, measurable step instead of a big rollout.',
      },
    ],
  },
  engagements: {
    eyebrow: 'Ways to work together',
    headline: [
      { text: 'Pick the smallest engagement ' },
      { text: 'that answers your question', accent: true },
    ],
    description: 'Each one has a fixed scope agreed in writing before it starts.',
    items: [
      {
        id: 'opportunity-review',
        icon: 'SearchCheck',
        meta: 'Best first step, delivered in writing',
        title: 'AI opportunity review',
        description:
          'A working session about how your business runs today, followed by a short written review of where AI could help, ranked by value and effort. It also names what isn’t worth doing yet, and fixes that need no AI at all.',
      },
      {
        id: 'roadmap',
        icon: 'ListChecks',
        meta: 'For owners ready to act',
        title: 'Roadmap and tool selection',
        description:
          'A deeper look that turns the top opportunities into a 90-day plan: which tools to use, rough running costs, what data each one needs and how to test one change before committing to more.',
      },
      {
        id: 'second-opinion',
        icon: 'ClipboardCheck',
        meta: 'Before you sign',
        title: 'Second opinion',
        description:
          'Already have a quote, a demo or a contract for an AI tool or chatbot? We review it and tell you what it will really do, what it will cost to run and what to ask the vendor.',
      },
      {
        id: 'team-session',
        icon: 'Users',
        meta: 'For your team',
        title: 'Team working session',
        description:
          'A practical session for your staff on using AI tools well in everyday work, with simple rules for customer information and when to ask a person.',
      },
    ],
  },
  deliverable: {
    eyebrow: 'What you walk away with',
    headline: [{ text: 'A short written plan ' }, { text: 'you can act on', accent: true }],
    description:
      'You keep the written review whether or not you hire us to build anything. It’s written so you could hand it to any developer or vendor.',
    outline: {
      title: 'AI opportunity review: example structure',
      sections: [
        {
          heading: 'How work flows today',
          text: 'Where inquiries, bookings and records go, and where they stall.',
        },
        {
          heading: 'Ranked opportunities',
          text: 'Three to five ideas, each with value, effort and risk.',
        },
        { heading: 'What to leave alone', text: 'Ideas that aren’t worth it yet, and why.' },
        {
          heading: 'Tools and running costs',
          text: 'A shortlist with trade-offs and rough monthly costs.',
        },
        {
          heading: 'Data and privacy notes',
          text: 'What each idea touches and what to check before using it.',
        },
        { heading: 'First step', text: 'One small change, how to test it and how to measure it.' },
      ],
      note: 'The structure we use for a review. Contents depend on your business.',
    },
  },
  howItWorks: {
    eyebrow: 'How it works',
    headline: [{ text: 'Four steps from ' }, { text: 'question to plan', accent: true }],
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Discovery call',
        description:
          'In 20 minutes we agree on the question you need answered and whether consulting is the right fit.',
      },
      {
        icon: 'MessageSquareText',
        title: 'Working session',
        description:
          'We walk through how your business runs, the tools you use and where time goes.',
      },
      {
        icon: 'FileText',
        title: 'Written review',
        description: 'You get the document: findings, ranked ideas, tools, costs and a first step.',
      },
      {
        icon: 'Handshake',
        title: 'Review meeting',
        description: 'We go through it together and you decide what, if anything, to do next.',
      },
    ],
  },
  compare: {
    eyebrow: 'Consulting or a build?',
    headline: [
      { text: 'How consulting differs ' },
      { text: 'from our other services', accent: true },
    ],
    caption: 'How AI consulting differs from AI automation and website development',
    columns: [
      { label: 'AI Consulting' },
      { label: 'AI Automation', href: ROUTES.service('ai-automation') },
      { label: 'Website Development', href: ROUTES.service('website-development') },
    ],
    rows: [
      {
        label: 'You get',
        cells: ['Advice and a written plan', 'Working automations', 'A live website'],
      },
      {
        label: 'Choose it when',
        cells: [
          'You’re unsure where AI fits or what to buy',
          'You know which task to automate',
          'Your website is costing you customers',
        ],
      },
      {
        label: 'Commitment',
        cells: [
          'Small, fixed scope; no obligation to build',
          'A build project, plus optional support',
          'A build project, plus optional care',
        ],
      },
    ],
  },
  fit: {
    eyebrow: 'Who it’s for',
    headline: [{ text: 'Is AI consulting ' }, { text: 'right for you?', accent: true }],
    fit: {
      title: 'A good fit if',
      items: [
        'You run a service business with a small team and no IT department',
        'You’re being pitched AI tools and want a second opinion before you buy',
        'You want a plan you can carry out with us, another provider or in-house',
        'You’re willing to share how your business really runs today',
      ],
    },
    notFit: {
      title: 'Probably not a fit if',
      items: [
        'You need an enterprise AI strategy or a large data science program',
        'You want legal, HIPAA or compliance sign-off (we flag issues; your advisers decide)',
        'You already know exactly what to build; go straight to AI automation',
      ],
    },
  },
  faq: {
    eyebrow: 'Questions',
    headline: [{ text: 'AI consulting ' }, { text: 'questions', accent: true }],
    ctaPrompt: 'Not sure you need consulting at all?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'What does AI consulting include for a small business?',
        answer:
          'A structured look at how your business runs, then written advice on where AI can save time or win customers, which tools fit, what they’ll cost to run, what to avoid and what to try first.',
      },
      {
        question: 'How is this different from your AI automation service?',
        answer:
          'Consulting is advice and planning. Automation is building working systems. Consulting answers “what should we do?”, and automation does it. You can buy consulting without hiring us to build.',
      },
      {
        question: 'What do I get at the end?',
        answer:
          'A short written document: how work flows today, ranked opportunities, what to leave alone, a tool shortlist with rough costs, data notes and one first step. Plus a meeting to go through it.',
      },
      {
        question: 'Do I have to hire you to build what you recommend?',
        answer:
          'No. The plan is yours. It’s written so you could give it to another provider or your own team.',
      },
      {
        question: 'We don’t have an IT person. Is this still useful?',
        answer:
          'Yes. It’s designed for owners and managers without a technical team. Everything is explained in plain English, and the first step is always something you can realistically manage.',
      },
      {
        question: 'How do you handle our customer or patient data?',
        answer:
          'We work from descriptions and examples first and ask for the least access needed. For health or other sensitive information, we point out what to check, and your own advisers make the compliance decisions.',
      },
      {
        question: 'How long does it take, and what does it cost?',
        answer:
          'It depends on which engagement you choose and the size of your business. Scope, timeline and price are agreed in writing before we start.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Bring your AI question to ' }, { text: 'a 20-minute call', accent: true }],
    description:
      'Tell us what you’re considering. We’ll tell you whether you need consulting, a build or neither.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
