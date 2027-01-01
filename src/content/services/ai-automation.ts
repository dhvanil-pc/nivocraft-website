import { ROUTES } from '@/config/routes';
import { type AutomationPage } from '@/types/pages/services';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

/** Offering ids are anchors that the menus link to, so keep them stable. */
export const AI_AUTOMATION: AutomationPage = {
  seo: {
    title: 'AI Automation Services for Small Businesses',
    description:
      'AI automation for U.S. service businesses: AI receptionists, missed-call text back, booking, reminders, CRM updates, internal workflows and reports.',
    openGraph: {
      title: 'AI Automation Services for Small Businesses | NivoCraft',
      description:
        'Take routine work off your team: replies, booking, reminders, CRM updates and reports.',
    },
  },
  service: {
    name: 'AI automation services',
    type: 'AI automation and business process automation',
  },
  hero: {
    headline: [{ text: 'AI automation services for small businesses' }],
    description:
      'We build systems that take routine work off your team: booking, reminders, follow-up, CRM updates, data moving between tools and simple reports. People handle what needs judgment.',
    primaryCta: DISCOVERY_CTA,
  },
  log: {
    title: 'Last night’s inquiries',
    disclosure: 'Example with sample data',
    entries: [
      {
        time: '9:47 PM',
        channel: 'Website chat',
        asked: '“Do you have any openings this Saturday?”',
        outcome: 'Booked: Saturday, 10:00 AM',
      },
      {
        time: '10:15 PM',
        channel: 'Text message',
        asked: '“Is swelling normal after filler?”',
        outcome: 'Handed to your licensed staff',
      },
      {
        time: '11:02 PM',
        channel: 'Instagram DM',
        asked: '“How much is a first consultation?”',
        outcome: 'Approved answer sent, follow-up scheduled',
      },
      {
        time: '12:20 AM',
        channel: 'Missed call',
        asked: 'No voicemail left',
        outcome: 'Text sent back, waiting for a reply',
      },
      {
        time: '6:40 AM',
        channel: 'Email',
        asked: '“Can I move my 9 AM?”',
        outcome: 'Moved to Thursday, 11:00 AM',
      },
    ],
  },
  offerings: {
    headline: 'The jobs we take off your team’s plate',
    description:
      'Each one can be built on its own. We suggest starting with the one that loses you the most customers.',
    navLabel: 'What we automate',
    exampleNote: 'Example with sample data',
    groups: [
      {
        id: 'group-answer',
        name: 'Answer',
        intro: 'For messages and calls that arrive while your team is busy or closed.',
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
              'A visitor asks whether you offer Saturday consultations. The chatbot answers from your published hours, asks what they need and sends you the details.',
            includes: [
              'Trained on your services, prices, hours and policies',
              'Says so when it doesn’t know, and offers a person',
              'Designed to match your website',
            ],
          },
        ],
      },
      {
        id: 'group-book',
        name: 'Book',
        intro: 'For getting a visit on the calendar and keeping it there.',
        items: [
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
                outcome: {
                  title: 'Appointment confirmed',
                  detail: 'Wed, 1:00 PM, reminder scheduled',
                },
              },
            },
          },
        ],
      },
      {
        id: 'group-follow-up',
        name: 'Follow up',
        intro:
          'For people who showed interest and went quiet, and past customers who are due back.',
        items: [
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
                {
                  icon: 'ListChecks',
                  title: 'Sequence ends',
                  detail: 'No more follow-ups are sent.',
                },
              ],
            },
          },
          {
            id: 'customer-reactivation',
            headline: 'Customer reactivation',
            description:
              'Invites past customers back when a service is due, such as a follow-up treatment or a yearly visit, using your own customer list and opt-in rules.',
            example:
              'A customer who came in last spring gets a short note when their yearly service is due, with a link to book.',
            includes: [
              'Lists built from your own customer records',
              'Messages only to people who agreed to hear from you',
              'You review the list and wording before anything is sent',
            ],
          },
        ],
      },
      {
        id: 'group-records',
        name: 'Keep records',
        intro: 'For the copying and updating your team does by hand.',
        items: [
          {
            id: 'crm-automation',
            headline: 'CRM automation',
            description:
              'Creates and updates contact records, tags where each lead came from and gives your team a short summary instead of a long thread.',
            example:
              'A client books a facial online. Their record is created in your CRM with the service, date and how they found you, and your team sees it the next morning.',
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
                meta: 'Client record',
                fields: [
                  { label: 'Source', value: 'Online booking, found you on Instagram' },
                  { label: 'Status', value: 'Facial booked' },
                  { label: 'Appointment', value: 'Thursday, 2:00 PM' },
                  { label: 'Next step', value: 'Send the intake form' },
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
              'A new client fills in your intake form. Their details go to your CRM, the visit appears on the calendar and your front desk gets a note.',
            includes: [
              'We map the steps with you before we build',
              'Alerts when something needs a person',
              'Documentation for every workflow',
            ],
          },
        ],
      },
    ],
  },
  humanLine: {
    headline: 'We set the limits with you before launch',
    columns: [
      {
        title: 'Runs on its own',
        items: [
          'Replies that use only information you approve',
          'Booking, confirmations and reminders from your calendar',
          'Follow-up that stops when someone replies, books or opts out',
          'Copying details into your CRM, calendar and spreadsheets',
        ],
      },
      {
        title: 'Stays with your team',
        items: [
          'Clinical questions, pricing exceptions, complaints and anything a licensed person must decide',
          'Questions the system can’t answer, passed to your staff with a summary',
          'Approving messages and rules before launch',
          'Any conversation your staff choose to take over',
        ],
      },
    ],
    note: 'If the steps change every time, we’ll suggest fixing the process first, sometimes with no new software at all. Some platforms and plans limit automated messages, so we check your accounts before quoting and tell you in writing what will connect.',
  },
  proof: {
    label: 'Client project',
    headline: 'An inquiry inbox for a client',
    description:
      'For Shubh Global Trade, quote requests are emailed to the owner and listed in one inbox with a status and follow-up date.',
    image: {
      src: '/images/case-studies/shubh-global-trade/admin-enquiry-inbox.webp',
      alt: 'Inquiry list with status tabs New, Contacted, Follow-up and Closed, search, and an Export CSV button',
      width: 1440,
      height: 900,
    },
    phoneCrop: { x: 276, y: 163, width: 476, height: 549 },
    caption: 'An inquiry inbox we built for a client. Shown with sample data.',
    link: { label: 'Read the case study', href: ROUTES.caseStudy('shubh-global-trade') },
  },
  tools: {
    headline: 'Works with the tools you already have',
    sentence:
      'We build around website chat and forms, Instagram DMs, WhatsApp, SMS, email, Google Calendar, Airtable and your existing CRM, where your plan, your provider’s rules and your software allow it. Not sure about yours? Bring the name to the call.',
    links: [
      { label: 'AI automation for med spas', href: ROUTES.industry('med-spas') },
      { label: 'Not sure where to start? AI consulting', href: ROUTES.service('ai-consulting') },
    ],
  },
  faq: {
    headline: [{ text: 'AI automation questions' }],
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
    headline: [{ text: 'Find out what’s worth automating' }],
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
