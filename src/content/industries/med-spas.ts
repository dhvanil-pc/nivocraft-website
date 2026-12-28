import { ROUTES } from '@/config/routes';
import { type MedSpaPageContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';
import { FOUNDER } from '../founder';

/**
 * Med spa page copy, moved here from the original home page and extended with websites, a demo
 * link and questions about both. The approved wording of the original sections is unchanged.
 */
export const MED_SPAS: MedSpaPageContent = {
  seo: {
    title: 'AI Receptionist & Websites for Med Spas',
    description:
      'AI receptionists and websites for med spas. Reply to Instagram DMs and texts, offer consultation times and follow up after hours. Book a free call.',
    openGraph: {
      title: 'AI Receptionist for Med Spas | NivoCraft',
      description:
        'Turn after-hours inquiries into booked consultations with custom AI automation built around your med spa.',
    },
    twitterDescription:
      'Answer inquiries, book consultations and follow up with leads around the clock.',
  },
  hero: {
    eyebrow: 'AI receptionist for med spas',
    headline: [
      { text: 'Turn after\u2011hours inquiries into ' },
      { text: 'booked consultations.', accent: true },
    ],
    description:
      'Our AI receptionist answers patient inquiries, books consultations and follows up with leads through Instagram, SMS and your website where supported, even when your med spa is closed.',
    primaryCta: PRIMARY_CTA,
    secondaryCta: { label: 'See how it works', href: '#how-it-works' },
    assurances: ['Free strategy call', 'No obligation', 'Tailored to your clinic'],
    image: {
      src: '/images/home/hero-front-desk-consultation.webp',
      alt: 'Smiling receptionist greeting a patient at a med spa front desk',
      width: 1254,
      height: 1254,
    },
    notification: {
      context: '9:47 PM · Clinic closed',
      label: 'Example',
      question: 'Do you have any openings this Saturday?',
      reply: 'We have 10 AM or 2 PM available. Which works best?',
      confirmation: '10 AM works for me!',
      outcome: 'Consultation booked',
      detail: 'Saturday, 10:00 AM · Confirmed at 9:48 PM',
      footer: 'Booked while your team was offline.',
    },
  },
  challenges: {
    eyebrow: 'The challenges',
    headline: [{ text: 'Where med spas ' }, { text: 'lose bookings', accent: true }],
    subtitle:
      'When your front desk is busy or the clinic is closed, inquiries wait, and patients may book elsewhere.',
    image: {
      src: '/images/home/challenges-patient-waiting.webp',
      alt: 'A woman on a sofa in the evening looks worried at her phone while she waits for a reply',
      width: 1402,
      height: 1122,
    },
    note: {
      label: 'Patient inquiry',
      disclosure: 'Example',
      time: '9:47 PM',
      question: 'Do you have any openings this Saturday?',
      status: 'Delivered · No reply',
      wait: '10 hr 43 min',
      waitSuffix: 'later',
      replyTime: '8:30 AM',
      reply: 'I’ve booked elsewhere. Thanks anyway!',
      outcome: 'Booking lost',
    },
    items: [
      {
        icon: 'Moon',
        title: 'After-hours inquiries',
        description: 'Messages sent after closing wait until morning.',
      },
      {
        icon: 'Hourglass',
        title: 'Slow replies',
        description: 'Patients who wait may book with another clinic.',
      },
      {
        icon: 'MessageCircleOff',
        title: 'Missed follow-ups',
        description: 'Interested leads go quiet without a follow-up.',
      },
      {
        icon: 'CalendarX',
        title: 'No-shows',
        description: 'Missed appointments leave slots that are hard to refill.',
      },
      {
        icon: 'CalendarClock',
        title: 'Missed rebookings',
        description: 'Patients leave without booking their next treatment.',
      },
      {
        icon: 'Headset',
        title: 'Busy front desk',
        description: 'Constant messages pull staff away from patients in the clinic.',
      },
    ],
    toggle: { show: 'Show all six challenges', hide: 'Show fewer challenges' },
  },
  solutions: {
    headline: [
      { text: 'How our AI receptionist helps your med spa ' },
      { text: 'book more consultations', accent: true },
    ],
    subtitle:
      'Med spa automation that answers, books and follows up with patients, and hands clinical questions to your team.',
    tabs: [
      {
        icon: 'MessageCircle',
        title: 'AI front desk',
        description:
          'Answers patient messages on supported channels, day or night, and routes clinical questions to your team.',
        solves: ['After-hours inquiries', 'Slow replies', 'Busy front desk'],
        panel: {
          type: 'chat',
          title: 'Maya',
          meta: 'Website chat, 9:47 PM',
          messages: [
            { kind: 'in', text: 'Do you have any openings this Saturday?' },
            {
              kind: 'out',
              text: 'Yes, I can offer a free consultation at 10:00 AM or 2:00 PM. Which works better?',
            },
            { kind: 'in', text: '10:00 please' },
            { kind: 'check', text: 'Calendar checked, 10:00 AM is still open' },
          ],
          outcome: {
            title: 'Consultation booked',
            detail: 'Sat, 10:00 AM, while the clinic was closed',
          },
        },
      },
      {
        icon: 'CalendarCheck',
        title: 'Appointment booking',
        description:
          'Offers open times, books consultations and handles reschedules and cancellations in your calendar.',
        solves: ['Slow replies', 'Missed rebookings'],
        panel: {
          type: 'booking',
          title: 'Choose a time',
          meta: 'Online booking',
          days: [
            { label: 'Thu', day: 16 },
            { label: 'Fri', day: 17 },
            { label: 'Sat', day: 18, selected: true },
            { label: 'Mon', day: 20 },
            { label: 'Tue', day: 21 },
          ],
          slots: [
            { label: '9:00 AM' },
            { label: '10:00 AM', selected: true },
            { label: '11:30 AM' },
            { label: '2:00 PM' },
            { label: '3:00 PM', unavailable: true },
            { label: '4:30 PM' },
          ],
          check: 'Calendar checked, 10:00 AM is still open',
          outcome: {
            title: 'Consultation booked',
            detail: 'Sat, 10:00 AM, added to your calendar',
          },
        },
      },
      {
        icon: 'RotateCcw',
        title: 'Lead follow-up',
        description: 'Follows up with interested leads and stops when they book or opt out.',
        solves: ['Missed follow-ups'],
        panel: {
          type: 'chat',
          title: 'Jordan',
          meta: 'Text message',
          messages: [
            { kind: 'in', text: 'How much is lip filler?' },
            {
              kind: 'out',
              text: 'It depends on your treatment plan. Would you like to book a consultation?',
            },
            { kind: 'stamp', text: 'Two days later, no reply yet' },
            { kind: 'out', text: 'Hi Jordan, Friday at 11:00 AM is open if you would like it.' },
            { kind: 'in', text: 'Yes, book it' },
            { kind: 'check', text: 'Calendar checked, 11:00 AM is still open' },
          ],
          outcome: { title: 'Consultation booked', detail: 'Fri, 11:00 AM, and follow-ups stop' },
        },
      },
      {
        icon: 'BellRing',
        title: 'Appointment reminders',
        description:
          'Sends timed reminders so patients can confirm or reschedule, and updates your calendar.',
        solves: ['No-shows'],
        panel: {
          type: 'chat',
          title: 'Maya',
          meta: 'Text message, Fri 9:00 AM',
          messages: [
            {
              kind: 'out',
              text: 'Hi Maya, see you tomorrow at 10:00 AM for your consultation. Reply C to confirm or R to reschedule.',
            },
            { kind: 'in', text: 'C' },
            { kind: 'out', text: 'Thanks, Maya. See you Saturday!' },
          ],
          outcome: {
            title: 'Visit confirmed by the patient',
            detail: 'Sat, 10:00 AM, updated in your calendar',
          },
        },
      },
      {
        icon: 'CalendarClock',
        title: 'No-show and rebooking recovery',
        description:
          'Offers new times after a missed visit and invites patients back when their next treatment is due.',
        solves: ['No-shows', 'Missed rebookings'],
        panel: {
          type: 'chat',
          title: 'Ana',
          meta: 'Text message, Tue 2:20 PM',
          messages: [
            {
              kind: 'out',
              text: 'Hi Ana, we missed you at 2:00 today. Would Thursday at 11:00 AM or Friday at 2:00 PM work instead?',
            },
            { kind: 'in', text: 'Friday works' },
            { kind: 'check', text: 'Calendar checked, Friday 2:00 PM is still open' },
          ],
          outcome: { title: 'Visit rebooked', detail: 'Fri, 2:00 PM, added to your calendar' },
        },
      },
      {
        icon: 'ArrowRightLeft',
        title: 'CRM sync and staff handoff',
        description:
          'Logs conversations and bookings in your CRM where supported, so your team knows where each lead stands.',
        solves: ['Busy front desk', 'Missed follow-ups'],
        panel: {
          type: 'crm',
          title: 'Maya T.',
          meta: 'CRM record',
          fields: [
            { label: 'Source', value: 'Website chat, 9:47 PM' },
            { label: 'Stage', value: 'Consultation booked, Sat 10:00 AM' },
            { label: 'Summary', value: 'Asked about treatments and Saturday openings.' },
            {
              label: 'For your team',
              value: 'Maya also has a clinical question. It was not answered by AI.',
            },
          ],
          outcome: {
            title: 'Handed to your licensed team',
            detail: 'The full conversation is attached',
          },
        },
      },
    ],
  },
  demo: {
    eyebrow: 'Demo',
    headline: [
      { text: 'See how AI turns inquiries into ' },
      { text: 'booked appointments.', accent: true },
    ],
    description:
      'From first message to confirmed visit, the AI answers, books and follows up while your team stays in control.',
    features: [
      {
        art: 'reply',
        title: 'Answers at any hour',
        description: 'Replies to pricing questions day or night, using your approved price list.',
      },
      {
        art: 'booking',
        title: 'Inquiry to booked consultation',
        description: 'Checks your calendar, offers open times and books the visit.',
      },
      {
        art: 'recovery',
        title: 'Lead and no-show recovery',
        description: 'Follows up with quiet leads and offers missed patients new times.',
      },
      {
        art: 'handoff',
        title: 'Safe staff handoff',
        description:
          'Sends clinical or urgent questions to your team with a summary. No AI diagnosis.',
      },
    ],
    video: {
      // Add the final demo video here (src, and optionally poster) to replace the placeholder.
      label: 'Demo video',
      placeholderNote: 'Demo video coming soon',
    },
    caption:
      'Fictional patient and demo data. Pricing and integrations are confirmed for each clinic.',
    ctaLabel: 'See It Working in Your Clinic',
    ctaNote: 'Free strategy call · No obligation',
  },
  beforeAfter: {
    eyebrow: 'Before and after',
    headline: [
      { text: 'Same clinic. ' },
      { text: 'More bookings.', accent: true },
      { text: ' Less manual work.' },
    ],
    description:
      'Here is how a day at the front desk can change once routine replies, bookings and follow-ups are automated and your team handles the rest.',
    before: {
      label: 'Before automation',
      title: 'Replies wait for the front desk',
      rows: [
        'Messages sit unanswered until someone is free to reply.',
        'Interested leads go quiet after the first conversation.',
        'An urgent question can get buried in a busy inbox.',
        'A no-show leaves a gap in the schedule.',
      ],
    },
    after: {
      label: 'With NivoCraft',
      title: 'Routine replies run automatically',
      rows: [
        'Replies go out day or night with approved pricing and open consultation times.',
        'Follow-ups continue until the lead books or opts out.',
        'Urgent questions go straight to your team with a conversation summary.',
        'Missed patients are offered new times and can rebook.',
      ],
    },
  },
  security: {
    eyebrow: 'Security & responsible AI',
    headline: [{ text: 'Your clinic. ' }, { text: 'Your control.', accent: true }],
    description:
      'Your team decides what the automation says and does, and patient information is handled with care.',
    items: [
      {
        icon: 'ShieldCheck',
        title: 'Privacy planned from the start',
        description:
          'We limit the patient information each message uses. Tell us your privacy requirements up front, and we confirm which tools and channels can meet them before we build.',
      },
      {
        icon: 'ClipboardCheck',
        title: 'You approve before launch',
        description:
          'Your clinic reviews and approves the messages and automations before anything goes live, and we test with fictional patients first.',
      },
      {
        icon: 'UserCheck',
        title: 'People handle clinical questions',
        description:
          'Clinical and sensitive questions go to your team. The AI does not diagnose, and your staff can step in.',
      },
    ],
  },
  midCta: {
    title: 'Ready to see it working',
    highlight: 'in your clinic?',
    description:
      'We’ll map your inquiry, booking and follow-up gaps and show where automation fits.',
    cta: { ...PRIMARY_CTA, label: 'Find Out What You Can Automate' },
    note: 'No pressure. No commitment.',
  },
  websites: {
    headline: [
      { text: 'Med spa website development that ' },
      { text: 'leads to a consultation', accent: true },
    ],
    description:
      'Patients compare clinics before they message one. We build new med spa websites and redesign dated ones, so the site answers their questions and booking is the easy next step.',
    site: {
      domain: 'lumen-aesthetics.example',
      brand: 'Lumen Aesthetics',
      nav: ['Treatments', 'Our team', 'Visit us'],
      title: 'Feel like yourself, well rested',
      text: 'Start with a free consultation. No pressure, just a plan.',
      button: 'Book a consultation',
      art: 'med-spa',
      tiles: ['Injectables', 'Skin', 'Laser'],
    },
    items: [
      {
        title: 'Treatment pages patients understand',
        description:
          'What it is, who it’s for, how long it takes and what to ask. Your clinical team approves the wording.',
      },
      {
        title: 'Booking that fits your software',
        description:
          'We connect to your booking platform where it allows it, or guide patients to its booking page. We confirm which one before we build.',
      },
      {
        title: 'Redesign without starting over',
        description:
          'We keep the pages that already bring in patients and forward old addresses to the new ones.',
      },
      {
        title: 'Ready for your AI receptionist',
        description:
          'Website chat and forms can feed the same conversations, calendar and follow-ups.',
      },
    ],
    link: {
      label: 'See website development services',
      href: ROUTES.service('website-development'),
    },
  },
  howItWorks: {
    eyebrow: 'How it works',
    headline: [{ text: 'From strategy call to ' }, { text: 'live automation', accent: true }],
    description:
      'A clear path from your first conversation to automations running in your clinic, with your team involved at every step.',
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Book a strategy call',
        description: 'Tell us how inquiries, bookings and follow-ups work at your clinic today.',
      },
      {
        icon: 'ClipboardList',
        title: 'Map your workflow',
        description: 'We find where inquiries wait, which follow-ups slip and which tools you use.',
      },
      {
        icon: 'Layers',
        title: 'Build your automation',
        description: 'We build around your workflow and confirm what your systems can connect to.',
      },
      {
        icon: 'Rocket',
        title: 'Test and launch',
        description: 'We test with fictional patients, launch with your team, then keep refining.',
      },
    ],
    tools: {
      label: 'Built around your existing med spa software',
      items: [
        { name: 'Instagram DMs', icon: '/icons/instagram.svg' },
        { name: 'WhatsApp', icon: '/icons/integrations/whatsapp.svg' },
        { name: 'SMS', icon: '/icons/sms.svg' },
        { name: 'Website forms', icon: '/icons/web-form.svg' },
        { name: 'Email', icon: '/icons/email.svg' },
        { name: 'Google Calendar', icon: '/icons/google-calendar.svg' },
        { name: 'Your existing CRM', icon: '/icons/crm.svg' },
      ],
      note: 'Channels and integrations are offered where supported. We confirm what your booking software and other tools can connect to before we build.',
    },
    cta: { label: PRIMARY_CTA.label, href: PRIMARY_CTA.href },
  },
  caseStudies: {
    headline: [{ text: 'See it in ' }, { text: 'a demonstration clinic', accent: true }],
    description:
      'Lumen Aesthetics is a fictional med spa we use to show the full system: inquiries, booking, reminders, follow-ups and staff handoff.',
    slugs: ['lumen-aesthetics'],
    link: { label: 'See all AI automation services', href: ROUTES.service('ai-automation') },
  },
  about: {
    eyebrow: 'About NivoCraft',
    headline: [
      { text: 'Built for your clinic. ' },
      { text: 'Backed by a real person.', accent: true },
    ],
    body: 'Hi, I’m Dhvanil, founder of NivoCraft. From your first strategy call to launch, you work directly with me. I build automation around your clinic’s existing tools, team and goals, helping you capture more bookings while your staff focuses on patient care.',
    founder: FOUNDER,
    differencesTitle: [{ text: 'Why choose ' }, { text: 'NivoCraft?', accent: true }],
    differences: [
      {
        icon: 'ClipboardCheck',
        title: 'Clear scope and pricing',
        description:
          'Before I build, you get the deliverables, integrations, timeline and costs in writing.',
      },
      {
        icon: 'MessageSquareText',
        title: 'Simple, honest communication',
        description:
          'While I build, I explain each decision in plain English. No technical background needed.',
      },
      {
        icon: 'Workflow',
        title: 'Documented handover',
        description:
          'At launch, you get a simple guide, the key details of each workflow and the support we agreed on.',
      },
      {
        icon: 'LifeBuoy',
        title: 'Direct founder support',
        description:
          'After launch, I’m your direct contact. I’ll also tell you when something needs your attention.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQs',
    headline: [{ text: 'Questions from ' }, { text: 'clinic owners', accent: true }],
    description: undefined,
    ctaPrompt: 'Wondering how AI could work for your clinic?',
    ctaLabel: 'Let’s Talk About Your Clinic',
    items: [
      {
        question: 'What does an AI receptionist do, and can it book after hours?',
        answer:
          'It replies to patient messages, answers routine questions from information you approve, offers open consultation times and follows up with leads, including when your clinic is closed. Your team handles clinical questions and can step in at any time.',
      },
      {
        question: 'Does it work with Instagram DMs, SMS and WhatsApp?',
        answer:
          'Where supported, yes. We confirm which channels your accounts and tools allow before we build, then set up replies and follow-ups on those channels. Email and website forms can be included where supported.',
      },
      {
        question: 'Can it help reduce no-shows?',
        answer:
          'It can send reminders that let patients confirm or reschedule, and offer new times after a missed visit. We can’t promise a specific reduction because results depend on your clinic. Reporting lets you track your own numbers.',
      },
      {
        question: 'Will AI replace my front desk team?',
        answer:
          'No. It handles routine replies, bookings and follow-ups so your team can focus on patients in the clinic. Your staff can step in at any time.',
      },
      {
        question: 'Will it work with our CRM and booking system?',
        answer:
          'Often, yes. We check what your software allows before we build and confirm in writing what can connect. Depending on compatibility, that can include SMS, Instagram DMs, WhatsApp, email, website forms, your CRM and your booking platform.',
      },
      {
        question: 'What happens if a patient asks a medical question?',
        answer:
          'It passes the conversation to your team with a short summary. Clinical questions always go to your licensed staff, and urgent concerns are flagged. The AI doesn’t diagnose or give medical advice.',
      },
      {
        question: 'Can we customize how it talks to patients?',
        answer:
          'Yes. We shape replies around your brand voice, services, pricing, hours and policies. You review and approve them before launch, so it sounds like your clinic, not a generic bot.',
      },
      {
        question: 'How do you protect patient information?',
        answer:
          'We limit the patient information each message uses. Tell us your privacy and HIPAA-related requirements up front, and we confirm which tools and channels can meet them before we build. If a Business Associate Agreement is needed, we settle that before handling any patient information.',
      },
      {
        question: 'Can you build or redesign our website too?',
        answer:
          'Yes. You can hire us for the website, the AI receptionist or both. If you already have a site you like, we can work alongside it.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'It depends on the automations, integrations and support you need. After your strategy call, you get a written proposal that separates setup, recurring and third-party costs, so you can decide with the full picture.',
      },
      {
        question: 'How long does it take to launch?',
        answer:
          'That depends on your workflows and integrations. Once we’ve reviewed them, you get a clear plan with an estimated launch date before any work begins.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'You get documented workflows, a simple guide for your team and the support we agreed on. Ongoing monitoring and improvements can be part of your plan.',
      },
      {
        question: 'How will I know it’s working?',
        answer:
          'We can set up reporting on response times, inquiries handled, appointments booked and follow-up results, so you can judge it on your own numbers.',
      },
      {
        question: 'What happens on the free strategy call?',
        answer:
          'We talk through how your clinic handles inquiries, bookings and follow-ups today, and where automation could help. You leave with clear next steps and no obligation.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Start with a conversation',
    headline: [
      { text: 'Don’t let the clinic down the street ' },
      { text: 'answer first', accent: true },
    ],
    description:
      'Tell us how your clinic handles inquiries today. We’ll show you where automation can help and what it would take.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, with clear next steps and no commitment.',
    hub: {
      label: 'AI Automation',
      description:
        'NivoCraft connects Instagram messages, your calendar, SMS and your CRM where supported.',
      tools: [
        { name: 'Instagram DM', detail: 'Capture and reply', icon: '/icons/instagram.svg' },
        { name: 'Calendar', detail: 'Book appointments', icon: '/icons/google-calendar.svg' },
        { name: 'SMS', detail: 'Reminders and follow-ups', icon: '/icons/sms.svg' },
        { name: 'Your existing CRM', detail: 'Update client records', icon: '/icons/crm.svg' },
      ],
    },
  },
};
