import { type CaseStudy } from '@/types/content';

/** Demonstration project: a fictional clinic with fictional patients. Never present it as a client. */
export const LUMEN_AESTHETICS: CaseStudy = {
  slug: 'lumen-aesthetics',
  status: 'draft',
  title: 'Lumen Aesthetics: AI Receptionist and Appointment Automation',
  industry: 'Med spa',
  category: 'ai-automation',
  label: 'Demonstration project',
  disclosure:
    'Lumen Aesthetics is not a real clinic or a client. We built it to show how a complete AI front desk works, using made-up patients and data.',
  summary:
    'A working AI front desk for a fictional med spa: it replies to inquiries, books consultations, sends reminders and hands clinical questions to staff.',
  featured: { illustration: 'lumen' },
  overview: [
    'Clinic owners often ask the same thing: “What would this look like in my business?” Slides don’t answer that well, so we built the system.',
    'Lumen Aesthetics has services, approved prices, opening hours, a calendar and a patient list, all fictional. The automation runs against them the way it would in a real clinic, which lets us show each step and test the difficult cases.',
  ],
  challenges: [
    {
      title: 'Messages after closing',
      detail: 'Messages arrive after closing, when nobody is at the front desk.',
      solvedBy: 0,
    },
    {
      title: 'Patients who go quiet',
      detail: 'Interested patients ask one question and then go quiet.',
      solvedBy: 1,
    },
    {
      title: 'Missed appointments',
      detail: 'Missed appointments leave gaps that are hard to fill.',
      solvedBy: 2,
    },
    {
      title: 'Clinical questions',
      detail: 'Clinical questions must reach licensed staff, never an automated answer.',
      solvedBy: 3,
    },
  ],
  solution: [
    {
      title: 'AI front desk',
      description:
        'Replies from the clinic’s approved information, checks the calendar and books the consultation.',
    },
    {
      title: 'Lead follow-up',
      description:
        'Sends up to two polite check-ins to patients who go quiet, and stops when they book or opt out.',
    },
    {
      title: 'Reminders and no-show recovery',
      description:
        'Lets patients confirm or reschedule, and offers new times after a missed visit.',
    },
    {
      title: 'Staff handoff',
      description:
        'Sends clinical or urgent questions to the team with a short summary. The AI doesn’t answer them.',
    },
  ],
  implementation: [
    {
      title: 'Map the front desk',
      description:
        'We wrote down what a receptionist does with a new inquiry, including when to stop and get a person.',
    },
    {
      title: 'Set the limits',
      description:
        'Prices, services and wording come from one approved source. Medical topics are off limits.',
    },
    {
      title: 'Build separate workflows',
      description:
        'Front desk, follow-up, reminders, no-show recovery and patient check-ins each run on their own, so one can change without breaking the rest.',
    },
    {
      title: 'Test the awkward cases',
      description:
        'We ran fictional patients through late replies, taken slots, opt-outs and clinical questions, and added alerts for when something fails.',
    },
  ],
  tools: [
    'n8n',
    'Google Gemini',
    'Airtable',
    'Google Calendar',
    'SMS',
    'Website form',
    'Instagram DMs',
  ],
  screenshots: [],
  previews: [
    {
      caption: 'An inquiry at 9:47 PM becomes a booked consultation.',
      panel: {
        type: 'chat',
        title: 'Maya',
        meta: 'Website chat, 9:47 PM',
        messages: [
          { kind: 'in', text: 'How much is lip filler, and are you open Saturday?' },
          {
            kind: 'out',
            text: 'I can share our price list. A free consultation comes first: Saturday at 10:00 or 2:00?',
          },
          { kind: 'in', text: '10:00 please' },
          { kind: 'check', text: 'Calendar checked, 10:00 AM is open' },
        ],
        outcome: { title: 'Consultation booked', detail: 'Sat, 10:00 AM' },
      },
    },
    {
      caption: 'A clinical question goes to staff with a summary.',
      panel: {
        type: 'crm',
        title: 'Priya S.',
        meta: 'Staff alert',
        fields: [
          { label: 'Reason', value: 'Question about a reaction after treatment' },
          {
            label: 'Summary',
            value: 'Asked if swelling is normal on day two. Not answered by AI.',
          },
          { label: 'Told patient', value: 'A team member will contact you shortly.' },
          { label: 'Priority', value: 'Urgent' },
        ],
        outcome: { title: 'Sent to licensed staff', detail: 'Full conversation attached' },
      },
    },
    {
      caption: 'A missed visit gets a new time instead of silence.',
      panel: {
        type: 'chat',
        title: 'Daniel',
        meta: 'Text message, 3:20 PM',
        messages: [
          {
            kind: 'out',
            text: 'Hi Daniel, we missed you today. Would Thursday at 1:00 PM or Friday at 11:00 AM work?',
          },
          { kind: 'in', text: 'Friday is good' },
          { kind: 'check', text: 'Calendar checked, Friday 11:00 AM is open' },
        ],
        outcome: { title: 'Visit rebooked', detail: 'Fri, 11:00 AM' },
      },
    },
  ],
  outcomes: [],
  relatedServices: [
    {
      service: 'ai-automation',
      offeringIds: [
        'ai-receptionist',
        'appointment-automation',
        'lead-follow-up',
        'crm-automation',
      ],
    },
  ],
  seo: {
    title: 'Lumen Aesthetics: AI Receptionist Demo',
    description:
      'A demonstration AI receptionist for a fictional med spa. See how it replies to inquiries, books consultations, follows up and hands clinical questions to staff.',
  },
};
