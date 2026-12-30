import { ROUTES } from '@/config/routes';
import { type HvacPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

export const HVAC: HvacPageContent = {
  seo: {
    title: 'AI Automation & Websites for HVAC Companies',
    description:
      'Missed-call text back, after-hours request capture, estimate follow-up, maintenance reminders and fast websites for U.S. HVAC companies.',
    openGraph: {
      title: 'AI Automation & Websites for HVAC Companies | NivoCraft',
      description: 'Capture service requests while your techs are on the job.',
    },
  },
  service: {
    name: 'AI automation and websites for HVAC companies',
    type: 'AI automation and website development',
  },
  hero: {
    headline: [
      { text: 'AI automation and websites ' },
      { text: 'for HVAC companies', accent: true },
    ],
    description:
      'When your techs are on jobs and the office line is busy, calls go to voicemail and homeowners call the next company. We set up text-back, request capture and follow-up that run on your rules, and websites that make it easy to book a visit.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'Follow a Service Request', href: '#service-request' },
    assurances: ['Works by text, web chat and email, not voice calls', 'You approve every message'],
  },
  beforeAfter: {
    eyebrow: 'Where jobs slip away',
    headline: [{ text: 'Common gaps ' }, { text: 'in an HVAC office', accent: true }],
    before: {
      label: 'Today',
      title: 'Requests that slip through',
      rows: [
        'Heat waves and cold snaps bring more calls than the office can answer.',
        'Evening and weekend messages sit until the office opens.',
        'Replacement quotes are sent once and never followed up.',
        'Spring and fall tune-ups depend on someone remembering to call.',
      ],
    },
    after: {
      label: 'With NivoCraft',
      title: 'Requests with a next step',
      rows: [
        'A missed call triggers a text, where your phone provider supports it, so the homeowner can explain the problem right away.',
        'Requests are sorted by urgency and sent to the on-call person or the morning list.',
        'A polite check-in goes out after a set number of days and stops when the customer replies or decides.',
        'Seasonal reminders go to plan members with a link to pick a time.',
      ],
    },
  },
  journey: {
    eyebrow: 'One request, start to finish',
    headline: [{ text: 'An evening ' }, { text: 'cooling request', accent: true }],
    description:
      'An illustration of a workflow we can build. Times, addresses and details are examples.',
    disclosure: 'Example with a fictional customer',
    steps: [
      {
        time: '7:58 PM',
        icon: 'Thermometer',
        title: 'Request comes in',
        description: '“AC is running but it’s 84 upstairs,” sent from your website on a phone.',
      },
      {
        time: '7:59 PM',
        icon: 'ClipboardList',
        title: 'Details collected',
        description: 'Address, system age, symptoms and whether anyone at home is vulnerable.',
      },
      {
        time: '8:00 PM',
        icon: 'CalendarCheck',
        title: 'Window held',
        description: 'Friday 8 to 10 AM, from the openings you allow for service calls.',
      },
      {
        time: 'Next day',
        icon: 'Truck',
        title: 'Dispatch confirms',
        description: 'Your office reviews the summary, assigns a tech and confirms the visit.',
      },
    ],
  },
  capabilities: {
    eyebrow: 'What we set up',
    headline: [{ text: 'Automation ' }, { text: 'for HVAC', accent: true }],
    description: 'Choose one to begin with. Each depends on what your current software allows.',
    items: [
      {
        icon: 'PhoneMissed',
        title: 'Missed inquiry capture',
        description:
          'Replies to web, text and social messages you can’t get to. Missed calls can trigger a text where your phone provider supports it.',
      },
      {
        icon: 'CalendarClock',
        title: 'Service scheduling',
        description:
          'Offers the arrival windows you set and leaves final dispatch decisions to your office.',
      },
      {
        icon: 'FileText',
        title: 'Estimate follow-up',
        description:
          'Checks in after a quote, answers simple questions and tells you who is ready to talk.',
      },
      {
        icon: 'BellRing',
        title: 'Visit and seasonal reminders',
        description:
          'Confirms tomorrow’s appointment, and invites past customers back for spring and fall tune-ups.',
      },
      {
        icon: 'Contact',
        title: 'Lead tracking',
        description:
          'Keeps every request, address and status in one list, so nothing lives on a sticky note.',
      },
      {
        icon: 'MessageSquareText',
        title: 'Customer updates',
        description:
          'Sends the “on the way” and “how did we do?” messages your office rarely has time for.',
      },
    ],
    link: { label: 'AI automation services', href: ROUTES.service('ai-automation') },
  },
  emergencies: {
    eyebrow: 'Safety rules first',
    headline: [
      { text: 'Some requests should ' },
      { text: 'never wait for automation', accent: true },
    ],
    description:
      'We write these rules with you before anything goes live. The automation never troubleshoots a safety problem.',
    rules: [
      {
        when: 'Gas smell or carbon monoxide alarm',
        then: 'The person gets your approved safety message to leave and call emergency services, and your on-call contact is alerted.',
      },
      {
        when: 'No heat or cooling with a baby, an older adult or someone with a medical condition at home',
        then: 'The request is marked urgent and sent to your on-call person instead of the morning list.',
      },
      {
        when: 'Upset customers or a request for a person',
        then: 'The conversation is handed over with a summary, so nobody has to explain twice.',
      },
    ],
    note: 'Final wording and escalation contacts are yours to approve.',
  },
  websites: {
    eyebrow: 'HVAC website design',
    headline: [
      { text: 'An HVAC website that answers ' },
      { text: '“do you come out here?”', accent: true },
    ],
    description:
      'Homeowners want three things: whether you fix their problem, whether you cover their area and how soon you can come.',
    site: {
      domain: 'northgate-air.example',
      brand: 'Northgate Air',
      nav: ['Repair', 'Install', 'Service areas'],
      title: 'AC out? Get on tomorrow’s schedule.',
      text: 'Repair, replacement and tune-ups for homes across the county.',
      button: 'Request service',
      art: 'hvac',
      form: {
        title: 'Request a quote',
        fields: ['What do you need?', 'ZIP code', 'Phone'],
        button: 'Send request',
      },
    },
    items: [
      {
        title: 'Quote request forms that help dispatch',
        description:
          'Short questions about the system, the problem and the ZIP code. No ten-field forms.',
      },
      {
        title: 'Service areas people can check',
        description:
          'A clear list of the towns you cover, with useful local detail instead of copied pages.',
      },
      {
        title: 'Separate pages for repair and replacement',
        description:
          'Someone with a broken unit and someone comparing systems need different information.',
      },
      {
        title: 'A tap to call at the right moment',
        description: 'Your number and the request button stay easy to reach on a phone.',
      },
    ],
    link: {
      label: 'See website development services',
      href: ROUTES.service('website-development'),
    },
  },
  howItWorks: {
    eyebrow: 'Getting started',
    headline: [{ text: 'Set up before ' }, { text: 'the next rush', accent: true }],
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Discovery call',
        description: 'Tell us how calls, dispatch and estimates work in your shop today.',
      },
      {
        icon: 'ClipboardList',
        title: 'Rules and software',
        description:
          'We agree on time windows, urgent cases and what your software can connect to.',
      },
      {
        icon: 'Layers',
        title: 'Build and test',
        description: 'We run made-up service requests through it, including the awkward ones.',
      },
      {
        icon: 'Rocket',
        title: 'Go live',
        description:
          'You approve the final version, and we review the first real requests with you.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    headline: [{ text: 'Questions from ' }, { text: 'HVAC owners', accent: true }],
    ctaPrompt: 'Want to walk through your busiest day?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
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
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Have it ready ' }, { text: 'before the next rush', accent: true }],
    description:
      'Tell us how calls, dispatch and estimates work in your shop today. We’ll show you where requests slip and what it would take to catch them.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
    hub: {
      label: 'HVAC automation',
      description:
        'NivoCraft connects service requests, your schedule, text updates and customer records where supported.',
      tools: [
        { name: 'Service request', detail: 'Capture the details', icon: '/icons/web-form.svg' },
        { name: 'Calendar', detail: 'Hold a time window', icon: '/icons/google-calendar.svg' },
        { name: 'SMS', detail: 'Confirm and remind', icon: '/icons/sms.svg' },
        { name: 'Your existing CRM', detail: 'Track every job lead', icon: '/icons/crm.svg' },
      ],
    },
  },
};
