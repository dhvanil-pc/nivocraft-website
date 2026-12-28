import { ROUTES } from '@/config/routes';
import { type HvacPageContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';

export const HVAC: HvacPageContent = {
  seo: {
    title: 'HVAC Website Development & AI Messaging',
    description:
      'Websites and AI automation for HVAC companies. Capture after-hours service requests, follow up on estimates and fill the schedule while techs are in the field.',
    openGraph: {
      title: 'HVAC websites and AI automation | NivoCraft',
      description: 'Capture service requests while your techs are on the job.',
    },
    twitterDescription:
      'Capture after-hours service requests, follow up on estimates and keep the schedule full.',
  },
  hero: {
    headline: [
      { text: 'Your HVAC techs are on the job. ' },
      { text: 'Who’s replying to new customers?', accent: true },
    ],
    description:
      'We build HVAC websites and automation that capture service requests, collect the details dispatch needs and follow up on estimates, day or night.',
    primaryCta: PRIMARY_CTA,
    secondaryCta: { label: 'Follow a Service Request', href: '#service-request' },
    assurances: ['Works by text, web chat and email, not voice calls', 'You approve every message'],
  },
  problems: {
    headline: [{ text: 'Where HVAC companies ' }, { text: 'lose jobs', accent: true }],
    description:
      'Demand comes in waves. The jobs you lose are often the ones that arrived at the worst moment.',
    items: [
      {
        problem: 'The first heat wave hits',
        effect:
          'Requests pile up, the office can’t keep up and homeowners may try the next company.',
        fix: { label: 'AI Receptionist', href: ROUTES.service('ai-automation', 'ai-receptionist') },
      },
      {
        problem: 'A system fails at 9 PM',
        effect: 'The message waits until morning. By then, someone else may have the job.',
        fix: { label: 'After-hours capture', href: '#service-request' },
      },
      {
        problem: 'Estimates go out and nobody checks back',
        effect: 'A replacement quote is a big decision. Silence feels like you’ve moved on.',
        fix: {
          label: 'Estimate follow-up',
          href: ROUTES.service('ai-automation', 'lead-follow-up'),
        },
      },
      {
        problem: 'Your website says “Contact us” and little else',
        effect: 'Homeowners can’t see whether you cover their town or fix their system.',
        fix: { label: 'HVAC website', href: '#hvac-website' },
      },
      {
        problem: 'Maintenance customers drift away',
        effect: 'Without a reminder, the spring tune-up slips and the relationship goes with it.',
        fix: {
          label: 'Customer Reactivation',
          href: ROUTES.service('ai-automation', 'customer-reactivation'),
        },
      },
    ],
  },
  journey: {
    headline: [{ text: 'One evening request, ' }, { text: 'handled properly', accent: true }],
    description:
      'An upstairs AC stops cooling on a Thursday night. Here’s what the homeowner and your team would see.',
    disclosure: 'Example with a fictional customer',
    steps: [
      {
        time: '8:52 PM',
        icon: 'Thermometer',
        title: 'The request comes in',
        description: '“AC is running but it’s 84 upstairs.” Sent from your website by phone.',
      },
      {
        time: '8:52 PM',
        icon: 'MessageCircle',
        title: 'Details are collected',
        description:
          'Address, system age, anyone at risk from the heat, and a photo of the unit label.',
      },
      {
        time: '8:56 PM',
        icon: 'CalendarCheck',
        title: 'A window is held',
        description: 'Friday, 8 to 10 AM, from the openings you allow for service calls.',
      },
      {
        time: '7:15 AM',
        icon: 'Truck',
        title: 'Dispatch has it all',
        description: 'The office reviews the summary, assigns a tech and confirms the visit.',
      },
      {
        time: 'Next week',
        icon: 'FileText',
        title: 'The estimate gets a nudge',
        description: 'If a repair quote is still open, a friendly check-in goes out.',
      },
    ],
  },
  capabilities: {
    headline: [{ text: 'What we can ' }, { text: 'set up for you', accent: true }],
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
  },
  emergencies: {
    headline: [{ text: 'Some calls should ' }, { text: 'never wait for a chatbot', accent: true }],
    description:
      'We write these rules with you before anything goes live. The automation doesn’t troubleshoot safety problems.',
    rules: [
      {
        when: 'Someone mentions a gas smell or a carbon monoxide alarm',
        then: 'They get the safety message you approved, telling them to leave and call emergency services, and your on-call person is alerted.',
      },
      {
        when: 'No heat or cooling, with a baby, an older adult or a medical condition at home',
        then: 'The request is marked urgent and goes to your on-call person instead of the morning list.',
      },
      {
        when: 'The person is upset or asks for a human',
        then: 'The conversation is handed over with a summary, so they don’t have to explain twice.',
      },
    ],
    note: 'Final wording and escalation contacts are yours to approve.',
  },
  websites: {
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
        title: 'Strategy call',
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
  demonstration: {
    headline: [{ text: 'See the parts ' }, { text: 'working together', accent: true }],
    description:
      'We built a complete demonstration for a fictional med spa. The setting is different, but the replies, calendar checks, follow-up and handover work the same way for service calls.',
    link: { label: 'See the demonstration', href: ROUTES.caseStudy('lumen-aesthetics') },
  },
  faq: {
    headline: [{ text: 'Questions from ' }, { text: 'HVAC owners', accent: true }],
    ctaPrompt: 'Want to walk through your busiest day?',
    ctaLabel: 'Plan My Setup',
    items: [
      {
        question: 'Does it work with ServiceTitan, Housecall Pro or Jobber?',
        answer:
          'That depends on your plan and what the software lets outside tools do. We check this before we quote. If a direct connection isn’t possible, requests can still reach your office by email, text or a shared list, ready to enter.',
      },
      {
        question: 'Will it answer our phones?',
        answer:
          'Our systems work by text, web chat and direct message, not voice. If your phone provider supports it, a missed call can trigger a text so the customer gets a response and can explain the problem.',
      },
      {
        question: 'What happens with a gas leak or carbon monoxide alarm?',
        answer:
          'The automation doesn’t try to help with the problem. It sends the safety message you approved, telling the person to leave and call emergency services, and alerts your on-call contact.',
      },
      {
        question: 'Can it give customers a price?',
        answer:
          'It can share fixed prices you approve, such as a diagnostic fee or a tune-up. Repair and replacement prices depend on what your tech finds, so it won’t guess.',
      },
      {
        question: 'Can we use it only after hours?',
        answer:
          'Yes. You can run it at night and on weekends, all day, or only when messages go unanswered for a set time.',
      },
      {
        question: 'Will it book jobs my techs can’t get to?',
        answer:
          'It only offers the windows you make available, and your office can require approval before anything is confirmed. Dispatch stays in your hands.',
      },
      {
        question: 'Do you handle both residential and commercial work?',
        answer:
          'Yes. They need different questions, so we can send commercial requests down a separate path to the right person.',
      },
      {
        question: 'Can you build a page for every town we serve?',
        answer:
          'Only where there’s something useful to say. Dozens of near-identical pages don’t help homeowners and can hurt your site in search. One strong service area page plus a few real local pages usually works better.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Before the season turns',
    headline: [{ text: 'Have it ready before ' }, { text: 'the phones light up', accent: true }],
    description:
      'Walk us through a busy day in your shop. We’ll show you where requests slip away and what we’d set up first.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, 20 minutes, no commitment.',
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
