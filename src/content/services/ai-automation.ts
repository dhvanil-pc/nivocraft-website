import { ROUTES } from '@/config/routes';
import { type AiAutomationPageContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';

/** Tools the build can connect to where supported. Add one only once it is genuinely deliverable. */
export const SUPPORTED_TOOLS = [
  { name: 'Website chat and forms', icon: '/icons/web-form.svg' },
  { name: 'Instagram DMs', icon: '/icons/instagram.svg' },
  { name: 'WhatsApp', icon: '/icons/integrations/whatsapp.svg' },
  { name: 'SMS', icon: '/icons/sms.svg' },
  { name: 'Email', icon: '/icons/email.svg' },
  { name: 'Google Calendar', icon: '/icons/google-calendar.svg' },
  { name: 'Airtable', icon: '/icons/integrations/airtable.svg' },
  { name: 'Your existing CRM', icon: '/icons/crm.svg' },
];

export const AI_AUTOMATION: AiAutomationPageContent = {
  seo: {
    title: 'AI Automation Services for Small Businesses',
    description:
      'AI receptionists, chatbots, appointment booking, lead follow-up and CRM automation for U.S. service businesses. Built around your tools, approved by you.',
    openGraph: {
      title: 'AI & Automation Services | NivoCraft',
      description:
        'Reply to every inquiry, book appointments and follow up without adding to your team’s day.',
    },
  },
  hero: {
    headline: [{ text: 'AI automation that handles ' }, { text: 'the busywork', accent: true }],
    description:
      'New inquiries get a reply. Appointments get booked. Quiet leads get a second message. Your team steps in for the conversations that need a person.',
    primaryCta: PRIMARY_CTA,
    secondaryCta: { label: 'See a Demonstration', href: ROUTES.caseStudy('lumen-aesthetics') },
    assurances: ['You approve every message', 'Works with your current tools where supported'],
  },
  offerings: {
    headline: [{ text: 'Seven ways to ' }, { text: 'take work off your plate', accent: true }],
    description:
      'Our AI automation services start with the task that costs you the most today. You can add others later, and they share the same customer records.',
    indexLabel: 'AI & automation services',
    items: [
      {
        id: 'ai-receptionist',
        headline: 'AI Receptionist',
        description:
          'An AI receptionist replies to people who message your business, answers common questions from information you approve, and offers open times. It works in writing: website chat, text, Instagram, WhatsApp and email where supported.',
        example:
          'A new customer texts at 8:15 PM to ask about price and availability. They get an answer and a booked time that evening, not the next morning.',
        includes: [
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
        headline: 'AI Chatbots',
        description:
          'A chatbot lives on your website and helps visitors who have a question before they’re ready to call. It answers from your own content, collects contact details and passes real opportunities to you.',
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
        headline: 'Appointment Automation',
        description:
          'Customers choose from times that are really open, get a confirmation, and receive reminders they can answer. If something comes up, they can reschedule without a phone call.',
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
        headline: 'Lead Follow-up Automation',
        description:
          'A quiet lead isn’t always a no. Follow-up automation checks back politely, a limited number of times, and stops when the person books, replies or opts out.',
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
        headline: 'CRM Automation',
        description:
          'A CRM is only useful when it’s current. We connect your inquiries, bookings and conversations so records update themselves where your CRM allows it.',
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
        headline: 'Workflow Automation',
        description:
          'Business process automation covers the repeat jobs behind the scenes: moving information between tools, notifying the right person, preparing a report. If your team does it the same way every time, it’s worth a look.',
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
        headline: 'Customer Reactivation',
        description:
          'Past customers already know you. Reactivation finds people who are due for another visit, or haven’t been in for a while, and sends a relevant message instead of a mass email.',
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
  recovery: {
    headline: [{ text: 'Missed inquiry recovery: ' }, { text: 'the second chance', accent: true }],
    description:
      'Even a well-run office misses messages. When that happens, the right system notices and does something about it.',
    disclosure: 'Example',
    steps: [
      {
        time: '12:20 PM',
        icon: 'PhoneMissed',
        title: 'An inquiry is missed',
        description: 'Everyone is with a customer. Nobody picks up.',
      },
      {
        time: '12:21 PM',
        icon: 'MessageSquareText',
        title: 'A text goes out',
        description:
          '“Sorry we missed you. How can we help?” Where your phone provider supports it.',
      },
      {
        time: '12:24 PM',
        icon: 'MessageCircle',
        title: 'The conversation starts',
        description: 'The person explains what they need and gets open times.',
      },
      {
        time: '12:30 PM',
        icon: 'Users',
        title: 'Booked, or handed over',
        description:
          'Either it’s on the calendar, or your team has a summary and a number to call.',
      },
    ],
  },
  tools: {
    headline: [{ text: 'Works with the ' }, { text: 'tools you already have', accent: true }],
    description:
      'These are the channels and tools we build around. We check your accounts and software before quoting, then confirm in writing what will connect.',
    label: 'Supported channels and tools',
    items: SUPPORTED_TOOLS,
    note: 'Availability depends on your plan, your provider’s rules and what your software allows. Not sure about yours? Bring the name to the call.',
  },
  useCases: {
    headline: [{ text: 'What it looks like ' }, { text: 'day to day', accent: true }],
    items: [
      {
        title: 'Med spa',
        when: 'A patient asks about a consultation after closing.',
        then: 'They get approved pricing, choose an open time and receive a reminder. Clinical questions go to your staff.',
        link: { label: 'Med spa automation', href: ROUTES.industry('med-spas') },
      },
      {
        title: 'HVAC company',
        when: 'A homeowner’s AC stops working on a Sunday.',
        then: 'The system collects the address, the problem and how urgent it is, then alerts whoever is on call.',
        link: { label: 'HVAC websites and messaging', href: ROUTES.industry('hvac') },
      },
      {
        title: 'Any appointment business',
        when: 'Someone cancels an hour before their visit.',
        then: 'They’re offered new times, and the open slot shows on your calendar.',
      },
      {
        title: 'Office admin',
        when: 'Friday comes and the owner wants numbers.',
        then: 'A short summary of new leads, bookings and open follow-ups arrives by email.',
      },
    ],
  },
  security: {
    eyebrow: 'Control and safety',
    headline: [{ text: 'You decide ' }, { text: 'what it can say', accent: true }],
    description:
      'Good automation has limits. We set them with you before launch and test them with made-up customers.',
    items: [
      {
        icon: 'ClipboardCheck',
        title: 'Approved answers only',
        description:
          'Prices, policies and wording come from you. If the answer isn’t in there, the AI says so and brings in a person.',
      },
      {
        icon: 'UserCheck',
        title: 'People stay in charge',
        description:
          'Sensitive, urgent or unusual messages go to your team. Staff can step into any conversation.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Only the data it needs',
        description:
          'Each workflow uses the least customer information it can, in accounts you control wherever possible.',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'How we set it up',
    headline: [{ text: 'A careful path to ' }, { text: 'switching it on', accent: true }],
    description:
      'The number of workflows and tools sets the price. You see setup, monthly and third-party costs in writing before work starts.',
    steps: [
      {
        icon: 'Search',
        title: 'Find the gap',
        description: 'We look at how inquiries, bookings and follow-ups work today.',
      },
      {
        icon: 'ClipboardList',
        title: 'Map and confirm',
        description: 'You get the workflow, the tools it connects to and the costs in writing.',
      },
      {
        icon: 'Workflow',
        title: 'Build and test',
        description: 'We run fictional customers through it and fix what doesn’t hold up.',
      },
      {
        icon: 'Rocket',
        title: 'Launch and adjust',
        description:
          'You approve it, we switch it on and we watch the first conversations with you.',
      },
    ],
  },
  caseStudies: {
    headline: [{ text: 'See a full system ' }, { text: 'in one place', accent: true }],
    description:
      'We built a complete AI front desk for a fictional clinic, so you can see how the parts fit before you commit.',
    slugs: ['lumen-aesthetics'],
  },
  faq: {
    headline: [{ text: 'What owners ask ' }, { text: 'about AI', accent: true }],
    ctaPrompt: 'Want to know if your tools can connect?',
    ctaLabel: 'Check My Setup',
    items: [
      {
        question: 'What’s the difference between an AI receptionist and a chatbot?',
        answer:
          'A chatbot answers questions on your website. An AI receptionist covers more: it can reply across several channels, check your calendar, book appointments and hand conversations to your team. Many businesses start with one and add the other later.',
      },
      {
        question: 'Does it answer phone calls?',
        answer:
          'Our systems work in writing: chat, text, direct messages and email. If your phone provider supports it, a missed call can trigger a text so the conversation still starts. We’ll check that before we quote.',
      },
      {
        question: 'Will customers know they’re talking to AI?',
        answer:
          'We recommend saying so. A short, friendly introduction such as “I’m the virtual assistant for…” sets the right expectation, and people can always ask for a person.',
      },
      {
        question: 'What happens when the AI gets something wrong?',
        answer:
          'We reduce the chance by limiting it to information you approve and testing it before launch. When it isn’t sure, it hands over to your team. Conversations are logged so you can review them and we can correct what needs correcting.',
      },
      {
        question: 'Will it replace my staff?',
        answer:
          'That’s not the goal. It handles routine replies, bookings and reminders so your people can spend their time on customers who need them.',
      },
      {
        question: 'What do I pay for each month?',
        answer:
          'Usually the third-party tools the system runs on, such as messaging, AI usage and hosting, plus any support you choose. Your proposal lists each one separately, so there’s no single mystery fee.',
      },
      {
        question: 'Can I start small?',
        answer:
          'Yes, and we suggest it. One workflow that solves a real problem teaches you more than ten at once. We can build on it when you’re ready.',
      },
      {
        question: 'Are automated texts allowed?',
        answer:
          'Business texting in the U.S. has rules about consent, registration and opt-outs. We build consent and opt-out handling into the workflow and set up your number with a messaging provider. For legal questions, please check with your attorney.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Find your first workflow',
    headline: [{ text: 'Which task would you ' }, { text: 'gladly never do again?', accent: true }],
    description:
      'Bring it to a free 20-minute call. We’ll tell you whether it can be automated, what it would connect to and whether it’s worth it.',
    cta: PRIMARY_CTA,
    reassurance: 'If automation isn’t the right answer, we’ll say so.',
    hub: {
      label: 'AI Automation',
      description: 'NivoCraft connects messages, your calendar, SMS and your CRM where supported.',
      tools: [
        { name: 'Messages', detail: 'Capture and reply', icon: '/icons/integrations/whatsapp.svg' },
        { name: 'Calendar', detail: 'Book appointments', icon: '/icons/google-calendar.svg' },
        { name: 'SMS', detail: 'Reminders and follow-ups', icon: '/icons/sms.svg' },
        { name: 'Your existing CRM', detail: 'Update client records', icon: '/icons/crm.svg' },
      ],
    },
  },
};
