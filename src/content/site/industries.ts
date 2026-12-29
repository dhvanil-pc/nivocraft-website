import { ROUTES } from '@/config/routes';
import { type FaqItem, type SeoMeta } from '@/types/content';

/** Industries hub and HVAC page copy. The Med Spas page has its own frozen content file. */
export const INDUSTRIES_HUB = {
  seo: {
    title: 'Industries: AI Automation & Websites for Med Spas and HVAC',
    description:
      'NivoCraft builds AI automation and websites for med spas and HVAC companies, written around how each business takes inquiries, books work and follows up.',
  } satisfies SeoMeta,
  intro: {
    label: 'Industries',
    title: 'Built for med spas and HVAC companies first',
    lede: 'A med spa and an HVAC company both lose customers to slow replies, but for different reasons and through different software. We start with two industries so our examples, wording and integrations fit yours.',
  },
  items: [
    {
      title: 'Med spas and aesthetic clinics',
      href: ROUTES.industry('med-spas'),
      text: 'After-hours inquiries, consultation booking, reminders, no-show recovery and rebooking, with clinical questions always handed to your licensed staff.',
      meta: 'AI receptionist · booking · websites',
    },
    {
      title: 'HVAC companies',
      href: ROUTES.industry('hvac'),
      text: 'Missed calls while techs are on jobs, urgent requests routed to the on-call person, estimate follow-up, maintenance plan reminders and websites with clear service areas.',
      meta: 'Missed-call text back · estimates · websites',
    },
  ],
  other: {
    label: 'Other businesses',
    title: 'Not on the list?',
    text: 'If your business depends on calls, inquiries or appointments, such as a dental or physical therapy practice, a home services company or a local professional firm, much of the same work applies. Tell us how you work on a discovery call and we’ll say honestly whether we’re a fit.',
  },
  cta: {
    title: 'Talk it through for your business',
    text: 'Twenty minutes on how inquiries, bookings and follow-ups work in your business today, and where they slip.',
  },
};

export const HVAC_PAGE = {
  seo: {
    title: 'AI Automation & Websites for HVAC Companies',
    description:
      'Missed-call text back, after-hours request capture, estimate follow-up, maintenance reminders and fast websites for U.S. HVAC companies. Built around your dispatch rules.',
    openGraph: {
      title: 'AI Automation & Websites for HVAC Companies | NivoCraft',
      description: 'Capture service requests while your techs are on the job.',
    },
  } satisfies SeoMeta,
  intro: {
    label: 'For HVAC companies',
    title: 'AI automation and websites for HVAC companies',
    lede: 'When your techs are on jobs and the office line is busy, calls go to voicemail and homeowners call the next company. We set up text-back, request capture and follow-up that run on your rules, and websites that make it easy to book a visit.',
  },
  workflow: {
    title: 'An evening cooling request',
    steps: [
      {
        time: '7:58 PM',
        title: 'Request comes in',
        detail: '“AC is running but it’s 84 upstairs,” sent from your website on a phone.',
      },
      {
        time: '7:59 PM',
        title: 'Details collected',
        detail: 'Address, system age, symptoms and whether anyone at home is vulnerable.',
      },
      {
        time: '8:00 PM',
        title: 'Window held',
        detail: 'Friday 8–10 AM, from the openings you allow for service calls.',
      },
      {
        time: 'Next day',
        title: 'Dispatch confirms',
        detail: 'Your office reviews the summary, assigns a tech and confirms the visit.',
      },
    ],
    note: 'An illustration of a workflow we can build. Times, addresses and details are examples.',
  },
  problems: {
    label: 'Where jobs slip away',
    title: 'Common gaps in an HVAC office',
    items: [
      {
        problem: 'Missed calls during the rush',
        detail: 'Heat waves and cold snaps bring more calls than the office can answer.',
        fix: 'A missed call triggers a text, where your phone provider supports it, so the homeowner can explain the problem right away.',
      },
      {
        problem: 'After-hours requests that wait',
        detail: 'Evening and weekend messages sit until the office opens.',
        fix: 'Requests are collected, sorted by urgency and either sent to the on-call person or added to the morning list.',
      },
      {
        problem: 'Estimates that go quiet',
        detail: 'Replacement quotes are sent once and never followed up.',
        fix: 'A polite check-in after a set number of days, which stops when the customer replies or decides.',
      },
      {
        problem: 'Maintenance plans that lapse',
        detail: 'Spring and fall tune-ups depend on someone remembering to call.',
        fix: 'Seasonal reminders sent to plan members with a link to pick a time.',
      },
    ],
  },
  services: {
    label: 'What we set up',
    title: 'Automation and websites for HVAC',
    items: [
      {
        title: 'Missed-call text back and request capture',
        text: 'Collects the address, equipment, problem and urgency by text or web form and sends a clean summary to dispatch.',
        link: { label: 'AI automation services', href: ROUTES.service('ai-automation') },
      },
      {
        title: 'Scheduling within your rules',
        text: 'Offers only the windows you make available. Your office can approve every booking before it’s confirmed.',
      },
      {
        title: 'Estimate follow-up and reminders',
        text: 'Check-ins on open quotes, seasonal maintenance reminders, “on the way” texts and review requests.',
      },
      {
        title: 'HVAC website design',
        text: 'Separate repair and replacement pages, a clear service-area page, a quote form that asks what dispatch needs and a tap-to-call button that’s always in reach.',
        link: {
          label: 'Website development services',
          href: ROUTES.service('website-development'),
        },
      },
    ],
  },
  safety: {
    label: 'Safety rules first',
    title: 'Some requests should never wait for automation',
    intro:
      'We write these rules with you before anything goes live. Final wording and escalation contacts are yours to approve.',
    items: [
      {
        problem: 'Gas smell or carbon monoxide alarm',
        detail: 'The automation never troubleshoots a safety problem.',
        fix: 'The person gets your approved safety message to leave and call emergency services, and your on-call contact is alerted.',
      },
      {
        problem: 'No heat or cooling with a vulnerable person at home',
        detail: 'A baby, an older adult or someone with a medical condition.',
        fix: 'The request is marked urgent and sent to your on-call person instead of the morning list.',
      },
      {
        problem: 'Upset customers or a request for a person',
        detail: 'Some conversations need a human from the start.',
        fix: 'The conversation is handed over with a summary, so nobody has to explain twice.',
      },
    ],
  },
  faq: [
    {
      question: 'Does it work with ServiceTitan, Housecall Pro or Jobber?',
      answer:
        'That depends on your plan and what the software lets outside tools do. We check before we quote. If a direct connection isn’t possible, requests can still reach your office by email, text or a shared list, ready to enter.',
    },
    {
      question: 'Will it answer our phones?',
      answer:
        'No. Our systems work by text, web chat and direct message, not voice. If your phone provider supports it, a missed call can trigger a text so the customer gets a response and can explain the problem.',
    },
    {
      question: 'Can it give customers a price?',
      answer:
        'It can share fixed prices you approve, such as a diagnostic fee or a tune-up. Repair and replacement prices depend on what your tech finds, so it won’t guess.',
    },
    {
      question: 'Can we use it only after hours?',
      answer:
        'Yes. You can run it at night and on weekends, all day, or only when calls and messages go unanswered for a set time.',
    },
    {
      question: 'Do you handle residential and commercial work?',
      answer:
        'Yes. They need different questions, so commercial requests can follow a separate path to the right person.',
    },
    {
      question: 'Can you build a page for every town we serve?',
      answer:
        'Only where there’s something useful to say. Dozens of near-identical pages don’t help homeowners and can hurt your site in search. One strong service-area page plus a few genuine local pages usually works better.',
    },
  ] satisfies FaqItem[],
  cta: {
    title: 'Have it ready before the next rush',
    text: 'Tell us how calls, dispatch and estimates work in your shop today. We’ll show you where requests slip and what it would take to catch them.',
  },
};
