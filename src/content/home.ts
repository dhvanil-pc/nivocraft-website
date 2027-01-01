import { ROUTES } from '@/config/routes';
import { type HomePageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';
import { FOUNDER } from './founder';

/**
 * Home page copy. Lead with the work and what it does for the business. Verified facts only:
 * NivoCraft was founded in 2026, and its one published client project is Shubh Global Trade.
 */
export const HOME: HomePageContent = {
  seo: {
    title: 'AI Automation & Websites for Service Businesses',
    description:
      'NivoCraft builds fast custom websites and AI automation for everyday business tasks, as separate services for U.S. service businesses. AI consulting too.',
    openGraph: {
      title: 'NivoCraft | Websites, AI Automation & AI Consulting',
      description:
        'Websites that help customers choose you. AI automation that handles routine work. Straight advice on where AI fits.',
    },
  },
  hero: {
    eyebrow: 'For U.S. service businesses',
    headline: [
      { text: 'Websites that win trust. ' },
      { text: 'AI automation that cuts busywork.', accent: true },
    ],
    description:
      'Get a fast website that helps people choose and contact you. Or automate routine work like booking, reminders, data entry and reports. Hire us for one or both.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'Compare Our Services', href: '#services' },
    assurances: ['Free 20-minute video call', 'Med spas and HVAC companies first'],
  },
  problems: {
    eyebrow: 'Problems we solve',
    headline: [
      { text: 'Where small service businesses ' },
      { text: 'lose time and customers', accent: true },
    ],
    description: 'If two or three of these sound familiar, a 20-minute call is worth it.',
    items: [
      {
        icon: 'Smartphone',
        problem: 'A website that undersells good work',
        detail: 'It looks dated, loads slowly on a phone and hides the phone number.',
        fix: 'A clear, fast website that makes calling or asking for a quote easy.',
      },
      {
        icon: 'Search',
        problem: 'Hard to find on Google',
        detail: 'Your services and service areas aren’t clearly explained on your site.',
        fix: 'Clear service pages, set up properly for search.',
      },
      {
        icon: 'MessageCircle',
        problem: 'Replies and follow-ups slip',
        detail: 'Your team is busy, so messages wait and open quotes go quiet.',
        fix: 'Automatic replies and follow-ups, using wording you approve.',
      },
      {
        icon: 'CalendarClock',
        problem: 'No-shows and reminder calls',
        detail: 'Someone has to confirm every visit by hand, or it gets skipped.',
        fix: 'Automated reminders that let customers confirm or reschedule.',
      },
      {
        icon: 'Repeat',
        problem: 'Admin work that eats your evenings',
        detail: 'Typing the same details into several tools, then building reports by hand.',
        fix: 'Workflows that move the data once and prepare simple reports.',
      },
      {
        icon: 'Sparkles',
        problem: 'Not sure which AI tools are worth it',
        detail: 'Every software vendor now sells AI, and the quotes are hard to compare.',
        fix: 'A written review of where AI fits, with tools and costs compared.',
      },
    ],
  },
  services: {
    eyebrow: 'Services',
    headline: [{ text: 'Three services. ' }, { text: 'Hire what you need.', accent: true }],
    description:
      'Each service stands on its own. Hire us for a website, for AI automation, for advice, or for any mix of them.',
    lanes: [
      {
        slug: 'ai-automation',
        title: 'AI Automation',
        description:
          'Software that handles routine work across your business, from booking and reminders to data entry and reports. Your team handles anything that needs judgment.',
        points: [
          'Replies, booking and reminders',
          'Follow-up and past customers',
          'CRM updates and data entry',
          'Internal workflows and reports',
        ],
        linkLabel: 'AI automation services',
        visual: {
          type: 'checklist',
          title: 'Routine work',
          meta: 'Example day',
          rows: [
            {
              label: 'Appointment reminders',
              detail: 'Sent for tomorrow’s visits',
              state: 'done',
              tag: 'Done',
            },
            {
              label: 'New customer details',
              detail: 'Copied from form to CRM',
              state: 'done',
              tag: 'Done',
            },
            {
              label: 'Weekly report',
              detail: 'Being prepared for the owner',
              state: 'now',
              tag: 'In progress',
            },
            {
              label: 'Past customer check-in',
              detail: 'Waiting for your approval',
              state: 'later',
              tag: 'Your turn',
            },
          ],
        },
      },
      {
        slug: 'website-development',
        title: 'Website Development',
        description:
          'A fast, custom website that explains what you do and makes it easy to call, book or ask for a quote. We also build custom web apps and admin panels.',
        points: [
          'New websites and redesigns',
          'Landing pages and admin panels',
          'Speed and SEO fixes',
          'Care after launch',
        ],
        linkLabel: 'Website development services',
        visual: {
          type: 'site',
          site: {
            domain: 'yourbusiness.example',
            brand: 'Your Business',
            nav: ['Services', 'Areas', 'About'],
            title: 'Reliable service, booked in minutes',
            text: 'Tell us what you need and pick a time that suits you.',
            button: 'Request a quote',
            art: 'storefront',
            tiles: ['Services', 'Reviews', 'Areas we cover'],
          },
        },
      },
      {
        slug: 'ai-consulting',
        title: 'AI Consulting',
        description:
          'Practical advice before you spend: where AI can save time, which tools are worth it, what to skip and what to try first. You get it in writing.',
        points: [
          'AI opportunity review',
          'Roadmap and tool selection',
          'Second opinion on a quote',
          'Team working session',
        ],
        linkLabel: 'AI consulting services',
        visual: {
          type: 'checklist',
          title: 'Ranked opportunities',
          meta: 'Example review',
          rows: [
            {
              label: 'Reply to after-hours inquiries',
              detail: 'High value, small effort',
              state: 'done',
              tag: 'Do first',
            },
            {
              label: 'Follow up on open quotes',
              detail: 'High value, needs a clean list',
              state: 'now',
              tag: 'Next',
            },
            {
              label: 'Summaries of long email threads',
              detail: 'Some value, easy to test',
              state: 'later',
              tag: 'Later',
            },
            {
              label: 'AI phone agent',
              detail: 'Running cost is higher than the time saved',
              state: 'later',
              tag: 'Leave alone',
            },
          ],
        },
      },
    ],
  },
  journey: {
    eyebrow: 'One automation example',
    headline: [{ text: 'An approved estimate ' }, { text: 'at an HVAC company', accent: true }],
    description: 'An illustration of the kind of workflow we build, not a client record.',
    disclosure: 'Example',
    steps: [
      {
        time: '2:15 PM',
        icon: 'FileText',
        title: 'Estimate approved',
        description: 'The customer accepts the estimate online.',
      },
      {
        time: '2:15 PM',
        icon: 'ClipboardList',
        title: 'Job created',
        description: 'Details are copied across once, with no retyping.',
      },
      {
        time: '2:16 PM',
        icon: 'CalendarPlus',
        title: 'Calendar updated',
        description: 'The agreed visit is added for the crew.',
      },
      {
        time: '2:16 PM',
        icon: 'BellRing',
        title: 'Everyone notified',
        description: 'The crew lead and customer both get a message.',
      },
    ],
  },
  industries: {
    eyebrow: 'Industries',
    headline: [{ text: 'Built around ' }, { text: 'how your industry works', accent: true }],
    description:
      'We start with two industries so the examples, wording and integrations fit. Other service businesses are welcome on a call.',
    panels: [
      {
        slug: 'med-spas',
        title: 'Med spas and aesthetic clinics',
        description:
          'After-hours inquiries, consultation booking, rebooking and a website that builds trust.',
        points: [
          'Consultation booking and reminders',
          'Rebooking past patients',
          'Clinical questions always go to your staff',
        ],
        linkLabel: 'See med spa solutions',
      },
      {
        slug: 'hvac',
        title: 'HVAC companies',
        description:
          'Missed calls while techs are on jobs, and a website with clear service areas.',
        points: ['Missed-call text back', 'Estimate follow-up', 'Maintenance plan reminders'],
        linkLabel: 'See HVAC solutions',
      },
    ],
  },
  caseStudies: {
    eyebrow: 'Client work',
    headline: [
      { text: 'A website and admin panel ' },
      { text: 'that run a business', accent: true },
    ],
    description:
      'Shubh Global Trade sells and services RO plants and water softeners. We built the site that brings in their quote requests and the panel where the owner answers each one.',
    slugs: ['shubh-global-trade'],
    link: { label: 'All case studies', href: ROUTES.caseStudies },
  },
  howItWorks: {
    eyebrow: 'How a project runs',
    headline: [{ text: 'From first call ' }, { text: 'to handover', accent: true }],
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Discovery call',
        description:
          'In 20 minutes you tell us what’s slowing you down. We ask about your tools and tell you plainly whether we can help.',
      },
      {
        icon: 'FileText',
        title: 'Written scope',
        description:
          'What we’ll build, what it connects to, the timeline and every cost, including third-party tools, in one document.',
      },
      {
        icon: 'Layers',
        title: 'Build and test',
        description:
          'We build in small steps, show you working pieces and test with made-up customers before anything goes live.',
      },
      {
        icon: 'KeyRound',
        title: 'Launch and handover',
        description:
          'Accounts in your name, a short guide for your team and the support we agreed on.',
      },
    ],
  },
  about: {
    eyebrow: 'Why NivoCraft',
    headline: [{ text: 'Built around ' }, { text: 'how your business runs', accent: true }],
    body: 'We start with the problem you want solved. It might be a website that doesn’t show your work well, or routine tasks that fill your team’s day. Then we build the smallest thing that fixes it: a website, an admin panel or an automated workflow. One accountable contact from the first call to handover.',
    founder: FOUNDER,
    differencesTitle: [{ text: 'What you can ' }, { text: 'count on', accent: true }],
    differences: [
      {
        icon: 'FileText',
        title: 'A written scope first',
        description: 'Scope, timeline and every cost agreed in writing before work starts.',
      },
      {
        icon: 'MessageCircle',
        title: 'Plain explanations',
        description: 'Each decision explained in everyday English as we build.',
      },
      {
        icon: 'UserCheck',
        title: 'People stay in charge',
        description: 'Anything clinical, sensitive or unusual goes to your team.',
      },
      {
        icon: 'KeyRound',
        title: 'Everything in your name',
        description: 'Accounts, documentation and a guide handed over at the end.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    headline: [{ text: 'Common ' }, { text: 'questions', accent: true }],
    ctaPrompt: 'Have a question about your own setup?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'What kinds of businesses do you work with?',
        answer:
          'U.S. service businesses. Our websites help customers find and choose you, and our AI automation handles routine work across your business. We focus on med spas and HVAC companies first, and we’re happy to talk with similar businesses such as clinics, home services and local professional firms.',
      },
      {
        question: 'Which service should I start with?',
        answer:
          'Start with what bothers you most. If your website is dated, slow or hard to find, start with the website. If replies, reminders, data entry or reports take too much time, start with AI automation. You don’t need one to get the other. If you’re unsure where AI fits, start with consulting.',
      },
      {
        question: 'How much does a project cost?',
        answer:
          'It depends on the number of pages or workflows and what needs to connect. After the discovery call you get a written proposal that separates one-time, monthly and third-party costs, so you can decide with the full picture.',
      },
      {
        question: 'Do I need technical knowledge?',
        answer:
          'No. We explain decisions in plain English, and you approve what customers will see before launch. At handover you get a short guide written for your team, not for developers.',
      },
      {
        question: 'Who owns the website and automations?',
        answer:
          'You do. Accounts, domains and software subscriptions are set up in your name wherever possible, and you get the logins and documentation at handover.',
      },
      {
        question: 'Can I see work you’ve done for a client?',
        answer:
          'Yes. Our case study for Shubh Global Trade shows the website and admin panel we built, with screenshots. We publish client work only with permission, and quote numbers only when they have been measured.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Tell us what you ' }, { text: 'want to fix', accent: true }],
    description:
      'In 20 minutes, ask about your website, your busywork or AI. You’ll leave with a clear next step, whether or not you work with us.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
    hub: {
      label: 'Your tools',
      description:
        'NivoCraft automation can connect your website form, calendar, SMS and CRM where supported.',
      tools: [
        { name: 'Website', detail: 'Receive form requests', icon: '/icons/web-form.svg' },
        { name: 'Calendar', detail: 'Book appointments', icon: '/icons/google-calendar.svg' },
        { name: 'SMS', detail: 'Reminders and follow-ups', icon: '/icons/sms.svg' },
        { name: 'Your existing CRM', detail: 'Update client records', icon: '/icons/crm.svg' },
      ],
    },
  },
};
