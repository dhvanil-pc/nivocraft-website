import { ROUTES } from '@/config/routes';
import { type ConsultingContent } from '@/types/pages/lane-c';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

/**
 * Four engagements, confirmed by the owner on December 30, 2026. No prices or promised results. Offering
 * ids are anchors that the menus link to, so keep them stable.
 */
export const AI_CONSULTING: ConsultingContent = {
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
    headline: [{ text: 'Know where AI fits in your business before you spend on it' }],
    description:
      'Practical AI consulting for small service businesses. We look at how your business actually runs, then tell you in writing where AI can save time or win customers, which tools are worth it, and what to leave alone.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'See the four offers', href: '#engagements' },
  },
  sample: {
    label: 'Sample, fictional business',
    title: 'AI opportunity review',
    business: 'Example Aesthetics, a two-person front desk',
    moreLabel: 'See the full sample',
    sections: [
      {
        heading: 'Current problem',
        items: [
          'Web and text inquiries arrive after closing.',
          'Staff answer them the next morning.',
          'Follow-up depends on who remembers.',
        ],
      },
      {
        heading: 'Recommended opportunity',
        items: [
          'Send an approved first reply after hours.',
          'Offer consultation times from the calendar.',
          'Pass clinical questions to licensed staff.',
        ],
      },
      {
        heading: 'Existing tools',
        more: true,
        items: [
          'Website contact form',
          'Business text number',
          'Google Calendar',
          'Client spreadsheet',
        ],
      },
      {
        heading: 'Integration notes',
        more: true,
        items: [
          'Form and calendar look connectable; confirm account access.',
          'Check the text provider’s automation and consent rules.',
          'Clean up the spreadsheet before importing it.',
        ],
      },
      {
        heading: 'Effort estimate',
        items: ['Small: about 1 to 2 weeks.', 'Example figure only, not a quote.'],
      },
      {
        heading: 'Risks and limits',
        more: true,
        items: [
          'Out-of-date hours or prices lead to wrong replies.',
          'Text messages need consent and an opt-out.',
          'Patient data needs a privacy review first.',
          'Your advisers make compliance decisions.',
        ],
      },
      {
        heading: 'Next steps',
        items: [
          'List the ten most common questions.',
          'Approve the reply wording.',
          'Test with made-up patients.',
          'Review results after two weeks.',
        ],
      },
    ],
  },
  engagements: {
    headline: 'Pick the smallest engagement that answers your question',
    description: 'Each one has a fixed scope agreed in writing before it starts.',
    items: [
      {
        id: 'opportunity-review',
        title: 'AI opportunity review',
        note: 'Best first step',
        chooseWhen: 'You want to know where AI could help before you spend anything on tools.',
        receive:
          'A short written review of where AI could help, ranked by value and effort. It also names what isn’t worth doing yet, and fixes that need no AI at all.',
        scope:
          'A working session about how your business runs today, the written review and a meeting to go through it.',
      },
      {
        id: 'roadmap',
        title: 'Roadmap and tool selection',
        chooseWhen: 'You’re ready to act on the top opportunities and need to choose tools.',
        receive:
          'A 90-day plan: which tools to use, rough running costs and what data each one needs.',
        scope:
          'A deeper look than the review, including how to test one change before committing to more.',
      },
      {
        id: 'second-opinion',
        title: 'Second opinion',
        chooseWhen:
          'You have a quote, demo or contract for an AI tool or chatbot and haven’t signed.',
        receive: 'What it will really do, what it will cost to run and what to ask the vendor.',
        scope: 'A review of the quote, demo or contract you bring.',
      },
      {
        id: 'team-session',
        title: 'Team working session',
        chooseWhen: 'Your staff use, or want to use, AI tools and there are no shared rules yet.',
        receive:
          'Simple rules for customer information and when to ask a person, and a view of where AI is useful in daily work.',
        scope: 'A practical session for your staff, built around their everyday work.',
      },
    ],
  },
  process: {
    headline: 'How a review runs',
    label: 'AI opportunity review',
    steps: [
      {
        label: 'Step 1',
        title: 'Working session',
        detail: 'About how your business runs today.',
      },
      {
        label: 'Step 2',
        title: 'Written review',
        detail: 'Where AI could help, ranked by value and effort, and what isn’t worth doing yet.',
      },
      { label: 'Step 3', title: 'Meeting', detail: 'We go through the review with you.' },
    ],
  },
  fit: {
    headline: 'Who AI consulting suits',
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
        'You already know exactly what to build',
      ],
    },
  },
  build: {
    lead: 'If you already know what to build, go straight to',
    links: [
      { label: 'AI automation', href: ROUTES.service('ai-automation') },
      { label: 'website development', href: ROUTES.service('website-development') },
    ],
  },
  faq: {
    headline: [{ text: 'AI consulting questions' }],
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
    headline: [{ text: 'Bring your AI question to a 20-minute call' }],
    description:
      'Tell us what you’re considering. We’ll tell you whether you need consulting, a build or neither.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
