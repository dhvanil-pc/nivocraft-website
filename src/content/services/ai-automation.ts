import { ROUTES } from '@/config/routes';
import { type AiAutomationPageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

/** Tools the build can connect to where supported. Add one only once it is genuinely deliverable. */
const SUPPORTED_TOOLS = [
  { name: 'Website chat and forms', icon: '/icons/web-form.svg' },
  { name: 'Instagram DMs', icon: '/icons/instagram.svg' },
  { name: 'WhatsApp', icon: '/icons/integrations/whatsapp.svg' },
  { name: 'SMS', icon: '/icons/sms.svg' },
  { name: 'Email', icon: '/icons/email.svg' },
  { name: 'Google Calendar', icon: '/icons/google-calendar.svg' },
  { name: 'Airtable', icon: '/icons/integrations/airtable.svg' },
  { name: 'Your existing CRM', icon: '/icons/crm.svg' },
];

/** Offering ids are anchors that the menus link to, so keep them stable. */
export const AI_AUTOMATION: AiAutomationPageContent = {
  seo: {
    title: 'AI Automation Services for Small Businesses',
    description:
      'AI automation for U.S. service businesses: missed-call text back, AI receptionists, booking, lead follow-up and CRM workflows, built around your tools.',
    openGraph: {
      title: 'AI Automation Services for Small Businesses | NivoCraft',
      description:
        'Reply to every inquiry, book appointments and follow up without adding to your team’s day.',
    },
  },
  service: {
    name: 'AI automation services',
    type: 'AI automation and business process automation',
  },
  hero: {
    headline: [{ text: 'AI automation services ' }, { text: 'for small businesses', accent: true }],
    description:
      'We build systems that answer new inquiries in minutes, offer open times, remind people of appointments, follow up with leads who go quiet and keep your records current. Your team handles the conversations that need a person.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'See a Demonstration', href: ROUTES.caseStudy('lumen-aesthetics') },
    assurances: ['You approve every message', 'Works with your current tools where supported'],
  },
  offerings: {
    eyebrow: 'What we automate',
    headline: [{ text: 'The jobs we take ' }, { text: 'off your team’s plate', accent: true }],
    description:
      'Each one can be built on its own. We suggest starting with the one that loses you the most customers.',
    indexLabel: 'What we automate',
    items: [
      {
        id: 'ai-receptionist',
        headline: 'AI receptionist',
        description:
          'Replies to texts, supported direct messages and missed calls (by text), using only information you approve. It collects the details you need, then books the visit or hands the conversation to your team.',
        example:
          'A new customer texts at 8:15 PM to ask about price and availability. They get an answer and a booked time that evening, not the next morning.',
        includes: [
          'Missed-call text back, SMS, website chat and supported direct messages',
          'Answers based only on information you approve',
          'Questions it shouldn’t answer go to your team with a summary',
          'Your staff can take over any conversation',
        ],
        visual: {
          type: 'panel',
          panel: {
            type: 'chat',
            title: 'Chris',
            meta: 'Text message, 8:15 PM',
            messages: [
              { kind: 'in', text: 'How much is a first visit, and are you open Saturday?' },
              {
                kind: 'out',
                text: 'A first visit is $95. Saturday has 9:00 or 11:30 open. Want one of those?',
              },
              { kind: 'in', text: '11:30 works' },
              { kind: 'check', text: 'Calendar checked, 11:30 AM is open' },
            ],
            outcome: { title: 'First visit booked', detail: 'Sat, 11:30 AM' },
          },
        },
      },
      {
        id: 'ai-chatbots',
        headline: 'Website chat assistant',
        description:
          'Answers common questions on your site, such as services, hours, prices you’ve published and service areas, and moves serious visitors to a booking or a callback.',
        example:
          'A visitor asks whether you serve their ZIP code. The chatbot confirms it, asks what they need and sends you the details.',
        includes: [
          'Trained on your services, prices, hours and policies',
          'Says so when it doesn’t know, and offers a person',
          'Designed to match your website',
        ],
        visual: {
          type: 'panel',
          panel: {
            type: 'chat',
            title: 'Website chat',
            meta: 'Visitor on your Services page',
            messages: [
              { kind: 'in', text: 'Do you cover 78704?' },
              { kind: 'out', text: 'We do. What can we help you with?' },
              { kind: 'in', text: 'Need a quote for two rooms' },
              { kind: 'out', text: 'Happy to help. What’s the best number to text your quote to?' },
            ],
            outcome: { title: 'New lead captured', detail: 'Sent to your inbox and CRM' },
          },
        },
      },
      {
        id: 'appointment-automation',
        headline: 'Booking and reminders',
        description:
          'Offers open times from your calendar, books, confirms and reminds, and lets people reschedule without calling. Missed visits get an offer of new times.',
        example:
          'A customer replies “R” to a reminder, picks a new time and frees the original slot for someone else.',
        includes: [
          'Checks your calendar before offering or confirming a time',
          'Reminders at the times you choose',
          'Follow-up after a missed appointment',
        ],
        visual: {
          type: 'panel',
          panel: {
            type: 'booking',
            title: 'Pick a time',
            meta: 'Online booking',
            days: [
              { label: 'Mon', day: 12 },
              { label: 'Tue', day: 13 },
              { label: 'Wed', day: 14, selected: true },
              { label: 'Thu', day: 15 },
              { label: 'Fri', day: 16 },
            ],
            slots: [
              { label: '9:00 AM', unavailable: true },
              { label: '10:30 AM' },
              { label: '1:00 PM', selected: true },
              { label: '2:30 PM' },
              { label: '3:30 PM', unavailable: true },
              { label: '4:30 PM' },
            ],
            check: 'Calendar checked, 1:00 PM is open',
            outcome: { title: 'Appointment confirmed', detail: 'Wed, 1:00 PM, reminder scheduled' },
          },
        },
      },
      {
        id: 'lead-follow-up',
        headline: 'Lead follow-up',
        description:
          'Checks back with people who asked for a quote or consultation and went quiet. It stops as soon as they reply, book or opt out.',
        example:
          'Someone asks for a price on Monday and disappears. On Wednesday they get a short message with two open times.',
        includes: [
          'Timing and wording you approve',
          'Stops as soon as someone replies, books or opts out',
          'Consent and opt-out built in for text messages',
        ],
        visual: {
          type: 'flow',
          title: 'Follow-up sequence',
          steps: [
            {
              icon: 'MessageCircle',
              title: 'Monday, 2:10 PM',
              detail: 'Lead asks for a price. Reply sent.',
            },
            {
              icon: 'Clock',
              title: 'Wednesday, 10:00 AM',
              detail: 'No answer yet. A short check-in goes out.',
            },
            {
              icon: 'CalendarCheck',
              title: 'Wednesday, 10:26 AM',
              detail: 'Lead replies and picks Friday, 3:00 PM.',
            },
            { icon: 'ListChecks', title: 'Sequence ends', detail: 'No more follow-ups are sent.' },
          ],
        },
      },
      {
        id: 'crm-automation',
        headline: 'CRM automation',
        description:
          'Creates and updates contact records, tags where each lead came from and gives your team a short summary instead of a long thread.',
        example:
          'A new lead messages you on Instagram. Their name, request and conversation appear in your CRM with the right status.',
        includes: [
          'New contacts created without copy and paste',
          'Status changes when someone books or cancels',
          'Tasks for your team when a person is needed',
        ],
        visual: {
          type: 'panel',
          panel: {
            type: 'crm',
            title: 'Taylor R.',
            meta: 'Contact record',
            fields: [
              { label: 'Source', value: 'Instagram DM, 6:52 PM' },
              { label: 'Status', value: 'Quote requested' },
              { label: 'Summary', value: 'Two rooms, prefers mornings, needs it done this month.' },
              { label: 'Next step', value: 'Call Taylor back tomorrow, 9:00 AM' },
            ],
            outcome: { title: 'Record created', detail: 'No typing needed from your team' },
          },
        },
      },
      {
        id: 'workflow-automation',
        headline: 'Workflow automation',
        description:
          'Moves information between your forms, calendar, spreadsheets and CRM, notifies the right person and prepares simple reports. If your team does it the same way every time, it’s worth a look.',
        example:
          'A signed estimate creates the job, adds it to the calendar, notifies the crew lead and sends the customer a confirmation.',
        includes: [
          'We map the steps with you before we build',
          'Alerts when something needs a person',
          'Documentation for every workflow',
        ],
        visual: {
          type: 'flow',
          title: 'When an estimate is approved',
          steps: [
            {
              icon: 'FileText',
              title: 'Estimate approved',
              detail: 'The customer accepts online.',
            },
            {
              icon: 'ClipboardList',
              title: 'Job created',
              detail: 'Details are copied across once, correctly.',
            },
            {
              icon: 'CalendarPlus',
              title: 'Calendar updated',
              detail: 'The visit is added for the crew.',
            },
            {
              icon: 'BellRing',
              title: 'Everyone notified',
              detail: 'Crew lead and customer both hear about it.',
            },
          ],
        },
      },
      {
        id: 'customer-reactivation',
        headline: 'Customer reactivation',
        description:
          'Invites past customers back when a service is due, such as a follow-up treatment or a seasonal tune-up, using your own customer list and opt-in rules.',
        example:
          'A customer who came in last spring gets a short note when their yearly service is due, with a link to book.',
        includes: [
          'Lists built from your own customer records',
          'Messages only to people who agreed to hear from you',
          'You review the list and wording before anything is sent',
        ],
        visual: {
          type: 'panel',
          panel: {
            type: 'chat',
            title: 'Morgan',
            meta: 'Last visit 11 months ago',
            messages: [
              {
                kind: 'out',
                text: 'Hi Morgan, your yearly service is due next month. Would you like to pick a time?',
              },
              { kind: 'in', text: 'Yes, any mornings?' },
              { kind: 'out', text: 'Tuesday the 6th at 9:00 AM is open.' },
              { kind: 'in', text: 'Perfect' },
            ],
            outcome: { title: 'Returning customer booked', detail: 'Tue, 9:00 AM' },
          },
        },
      },
    ],
  },
  journey: {
    eyebrow: 'One inquiry, start to finish',
    headline: [{ text: 'A consultation inquiry ' }, { text: 'after closing', accent: true }],
    description:
      'An illustration based on our Lumen Aesthetics demonstration, which uses a fictional clinic and fictional patients.',
    disclosure: 'Example with fictional details',
    steps: [
      {
        time: '9:47 PM',
        icon: 'MessageCircle',
        title: 'Message arrives',
        description: 'A website chat asks about Saturday availability.',
      },
      {
        time: '9:47 PM',
        icon: 'CalendarClock',
        title: 'Reply with real times',
        description: 'Approved answer plus two open slots from the calendar.',
      },
      {
        time: '9:49 PM',
        icon: 'CalendarCheck',
        title: 'Booked',
        description: 'The person picks 10 AM. The calendar and CRM update.',
      },
      {
        time: 'Fri 9 AM',
        icon: 'BellRing',
        title: 'Reminder sent',
        description: 'They can confirm or reschedule by text.',
      },
    ],
  },
  included: {
    eyebrow: 'What you get',
    headline: [{ text: 'Every automation ' }, { text: 'project includes', accent: true }],
    items: [
      'A written workflow map before anything is built',
      'Messages and rules you approve before launch',
      'Testing with made-up customers, including the awkward cases',
      'A clear handover path to your staff for anything sensitive',
      'Accounts and subscriptions in your name where possible',
      'A short guide for your team and the support we agreed on',
    ],
  },
  tools: {
    eyebrow: 'Integrations',
    headline: [{ text: 'Works with the ' }, { text: 'tools you already have', accent: true }],
    description:
      'These are the channels and tools we build around. We check your accounts and software before quoting, then confirm in writing what will connect.',
    label: 'Supported channels and tools',
    items: SUPPORTED_TOOLS,
    note: 'Availability depends on your plan, your provider’s rules and what your software allows. Not sure about yours? Bring the name to the call.',
  },
  caseStudies: {
    eyebrow: 'See it working',
    headline: [{ text: 'A demonstration ' }, { text: 'you can open', accent: true }],
    description:
      'Lumen Aesthetics is a fictional med spa we built to show a complete AI front desk, step by step.',
    slugs: ['lumen-aesthetics'],
  },
  limits: {
    eyebrow: 'Clear limits',
    headline: [{ text: 'What we ' }, { text: 'won’t automate', accent: true }],
    description: 'Good automation has limits. We set them with you before launch.',
    items: [
      {
        icon: 'UserCheck',
        title: 'Judgment calls',
        description:
          'Clinical questions, pricing exceptions, complaints and anything a licensed person must decide. The system hands these to your team with a summary and never answers them itself.',
      },
      {
        icon: 'Repeat',
        title: 'Messy processes',
        description:
          'If the steps change every time, automating them only makes the mess faster. We’ll suggest fixing the process first, sometimes with no new software at all.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Channels that don’t allow it',
        description:
          'Some platforms and plans limit automated messages. We check your accounts before quoting and tell you in writing what will connect.',
      },
    ],
  },
  related: {
    eyebrow: 'Read on',
    headline: [{ text: 'See it for ' }, { text: 'your situation', accent: true }],
    items: [
      {
        icon: 'Sparkles',
        title: 'Med spas',
        description: 'After-hours inquiries, consultations and rebooking.',
        href: ROUTES.industry('med-spas'),
      },
      {
        icon: 'AirVent',
        title: 'HVAC companies',
        description: 'Service requests, estimates and maintenance plans.',
        href: ROUTES.industry('hvac'),
      },
      {
        icon: 'ClipboardList',
        title: 'Not sure what to automate first?',
        description: 'Start with AI consulting and a written review.',
        href: ROUTES.service('ai-consulting'),
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    headline: [{ text: 'AI automation ' }, { text: 'questions', accent: true }],
    ctaPrompt: 'Want to know if your tools can connect?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'What is AI automation for a small business?',
        answer:
          'It’s software that handles repeat tasks on its own: replying to inquiries, booking appointments, sending reminders, following up and updating records. The AI part understands what people write, so replies fit the question instead of following a rigid script.',
      },
      {
        question: 'Will it work with my CRM and booking software?',
        answer:
          'Often, yes. We check what your software allows before we quote and confirm in writing what will connect. If something can’t connect, you’ll know before you pay for it.',
      },
      {
        question: 'Will it replace my front desk or office staff?',
        answer:
          'No. It takes routine replies, bookings and follow-ups off their plate so they can focus on customers in front of them. Your team can step into any conversation.',
      },
      {
        question: 'What happens when someone asks something the system can’t answer?',
        answer:
          'It tells the person a team member will follow up and sends your staff a short summary. Anything clinical, legal or sensitive always goes to a person.',
      },
      {
        question: 'What does it cost?',
        answer:
          'The number of workflows and tools sets the price. You get a written proposal that separates one-time setup, monthly support and third-party costs such as messaging and AI usage.',
      },
      {
        question: 'How long does it take to launch?',
        answer:
          'It depends on the workflows and integrations. After mapping them you get an estimated launch date in the written scope, before any work begins.',
      },
      {
        question: 'Do I need AI consulting first?',
        answer:
          'Not if you already know the problem, such as missed calls or slow follow-up. Consulting helps when you’re unsure where to start or you’re comparing several vendors.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Find out what’s ' }, { text: 'worth automating', accent: true }],
    description:
      'Bring one task your team repeats every day. In 20 minutes we’ll tell you whether it can be automated and roughly what it involves.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
    hub: {
      label: 'AI automation',
      description: 'NivoCraft connects your inquiries, calendar, SMS and CRM where supported.',
      tools: [
        { name: 'Website chat', detail: 'Reply to the inquiry', icon: '/icons/web-form.svg' },
        { name: 'Calendar', detail: 'Offer open times', icon: '/icons/google-calendar.svg' },
        { name: 'SMS', detail: 'Remind and follow up', icon: '/icons/sms.svg' },
        { name: 'Your existing CRM', detail: 'Keep records current', icon: '/icons/crm.svg' },
      ],
    },
  },
};
