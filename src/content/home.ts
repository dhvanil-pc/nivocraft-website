import { ROUTES } from '@/config/routes';
import { type HomePageContent } from '@/types/sections';

import { PRIMARY_CTA } from './cta';
import { FOUNDER } from './founder';

/** Agency home page: both services, side by side, for any U.S. service business. */
export const HOME: HomePageContent = {
  seo: {
    title: 'Website Development & AI Automation Agency',
    description:
      'NivoCraft builds websites and AI automation for U.S. service businesses, to help you reply to inquiries, book appointments and cut manual work.',
    openGraph: {
      title: 'Websites that convert. Automation that saves time.',
      description:
        'Website development and AI automation for U.S. service businesses. Start with either one, or connect both.',
    },
    twitterDescription:
      'Website development and AI automation for U.S. service businesses, built around the tools you already use.',
  },
  hero: {
    headline: [
      { text: 'Websites that convert. ' },
      { text: 'Automation that saves time.', accent: true },
    ],
    description:
      'We build high-performing websites and AI-powered automations that help businesses capture more leads, book more appointments and reduce manual work.',
    primaryCta: PRIMARY_CTA,
    secondaryCta: { label: 'Explore Our Work', href: ROUTES.caseStudies },
    assurances: ['Free 20-minute call', 'No obligation'],
  },
  problems: {
    headline: [
      { text: 'Lost customers rarely tell you ' },
      { text: 'why they left', accent: true },
    ],
    description:
      'They wait too long, get confused or give up. These are the gaps we fix most often.',
    items: [
      {
        problem: 'Your website looks dated or hard to use',
        effect:
          'Visitors can’t tell what you do or how to reach you, so they check the next company.',
        fix: {
          label: 'Website Redesign',
          href: ROUTES.service('website-development', 'website-redesign'),
        },
      },
      {
        problem: 'Inquiries arrive when nobody is free',
        effect: 'Evening and weekend messages sit until morning. Some people book elsewhere first.',
        fix: { label: 'AI Receptionist', href: ROUTES.service('ai-automation', 'ai-receptionist') },
      },
      {
        problem: 'Interested leads go quiet',
        effect: 'Everyone means to follow up, but the day gets busy and the lead goes cold.',
        fix: {
          label: 'Lead Follow-up Automation',
          href: ROUTES.service('ai-automation', 'lead-follow-up'),
        },
      },
      {
        problem: 'Your team types the same thing twice',
        effect:
          'Details move by hand from form to inbox to calendar to CRM, and mistakes creep in.',
        fix: {
          label: 'Workflow Automation',
          href: ROUTES.service('ai-automation', 'workflow-automation'),
        },
      },
    ],
  },
  services: {
    headline: [{ text: 'Two services. ' }, { text: 'Use one or both.', accent: true }],
    description:
      'Need a better website and nothing else? Fine. Happy with your site but buried in messages? Also fine. Each service stands on its own.',
    lanes: [
      {
        slug: 'website-development',
        title: 'Website Development',
        description:
          'A fast, clear website that explains what you do and gives people an easy way to call, book or ask for a quote.',
        linkLabel: 'Explore website development',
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
        slug: 'ai-automation',
        title: 'AI & Automation',
        description:
          'Systems that reply to new inquiries, book appointments, follow up and update your records, with your team in control.',
        linkLabel: 'Explore AI & automation',
        visual: {
          type: 'panel',
          panel: {
            type: 'chat',
            title: 'New inquiry',
            meta: 'Website chat, 7:12 PM',
            messages: [
              { kind: 'in', text: 'Hi, do you have anything open this week?' },
              {
                kind: 'out',
                text: 'Yes. Thursday at 10:00 AM or Friday at 2:00 PM. Which is better?',
              },
              { kind: 'in', text: 'Thursday please' },
              { kind: 'check', text: 'Calendar checked, Thursday 10:00 AM is open' },
            ],
            outcome: { title: 'Appointment booked', detail: 'Thu, 10:00 AM, after office hours' },
          },
        },
      },
    ],
  },
  together: {
    headline: [{ text: 'What happens when they ' }, { text: 'work together', accent: true }],
    description:
      'Your website brings the inquiry in. Automation makes sure it goes somewhere. Here is one request, start to finish.',
    disclosure: 'Example request',
    steps: [
      {
        time: '7:42 PM',
        icon: 'FormInput',
        title: 'Someone fills out your form',
        description: 'They ask for a quote from their phone. It takes less than a minute.',
      },
      {
        time: '7:42 PM',
        icon: 'MessageCircle',
        title: 'They get an automatic reply',
        description: 'The reply answers their question and offers times that are open.',
      },
      {
        time: '7:45 PM',
        icon: 'CalendarCheck',
        title: 'The appointment is booked',
        description: 'It lands on your calendar, and a reminder is scheduled.',
      },
      {
        time: '8:00 AM',
        icon: 'Contact',
        title: 'Your team sees everything',
        description: 'The contact, the request and the conversation are waiting in your CRM.',
      },
    ],
  },
  industries: {
    headline: [{ text: 'Built for ' }, { text: 'how your industry works', accent: true }],
    description:
      'A med spa and an HVAC company lose customers for different reasons. We design for the difference.',
    panels: [
      {
        slug: 'med-spas',
        title: 'Med Spas',
        description: 'Turn after-hours inquiries into booked consultations.',
        points: ['Consultation booking', 'No-show recovery', 'Clinical questions go to your staff'],
        linkLabel: 'See med spa solutions',
      },
      {
        slug: 'hvac',
        title: 'HVAC',
        description: 'Capture service requests while your techs are on the job.',
        points: ['After-hours requests', 'Estimate follow-up', 'Service area pages'],
        linkLabel: 'See HVAC solutions',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'How it works',
    headline: [{ text: 'From first call to ' }, { text: 'live and running', accent: true }],
    description: 'The same four steps for a website, an automation or both.',
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Talk it through',
        description: 'A free 20-minute call about your business and what is slowing you down.',
      },
      {
        icon: 'ClipboardList',
        title: 'Agree on the plan',
        description: 'You get the scope, timeline and costs in writing before any work begins.',
      },
      {
        icon: 'Layers',
        title: 'We build, you review',
        description: 'You see real progress and approve pages, wording and messages as we go.',
      },
      {
        icon: 'Rocket',
        title: 'Test and launch',
        description: 'We test everything first, then hand it over with a guide in plain English.',
      },
    ],
  },
  caseStudies: {
    headline: [{ text: 'See ' }, { text: 'how it comes together', accent: true }],
    description:
      'We label every project for what it is. A demonstration is called a demonstration.',
    slugs: ['lumen-aesthetics', 'nivocraft-website'],
    link: { label: 'See all case studies', href: ROUTES.caseStudies },
  },
  why: {
    headline: [{ text: 'You work with ' }, { text: 'the person building it', accent: true }],
    body: 'I’m Dhvanil Patel, founder of NivoCraft. There is no account manager passing messages along. From the first call to launch and after, you talk to me.',
    founder: FOUNDER,
    items: [
      {
        title: 'One person for both sides',
        description:
          'Your website and your automation are planned together, so nothing gets lost between two vendors.',
      },
      {
        title: 'Costs in writing first',
        description: 'You see setup, monthly and third-party costs separately before you decide.',
      },
      {
        title: 'Honest limits',
        description:
          'If your software can’t connect or automation isn’t worth it yet, I’ll tell you on the call.',
      },
      {
        title: 'Yours to run',
        description:
          'You get documentation and a simple guide, so you’re never stuck wondering how it works.',
      },
    ],
    link: { label: 'More about NivoCraft', href: ROUTES.about },
  },
  faq: {
    headline: [{ text: 'Questions we ' }, { text: 'hear first', accent: true }],
    ctaPrompt: 'Have a question about your own setup?',
    ctaLabel: 'Ask Us on a Call',
    items: [
      {
        question: 'Do I need both a website and automation?',
        answer:
          'No. You can hire us for a website only, automation only, or both. If you already have a website you like, automation can usually work alongside it. On the call we’ll tell you which one we’d start with.',
      },
      {
        question: 'Which businesses do you work with?',
        answer:
          'We work with small and mid-sized service businesses in the United States. Our industry pages focus on med spas and HVAC companies because appointments and quick replies matter so much there.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'It depends on the size of the site or the number of workflows and tools involved. After the call you get a written proposal that separates setup, ongoing and third-party costs, so you can decide with the full picture.',
      },
      {
        question: 'How long does a project take?',
        answer:
          'A single landing page is much quicker than a full website connected to your CRM. Once we agree on scope, you get a timeline with an estimated launch date before work begins.',
      },
      {
        question: 'Will it work with the software we already use?',
        answer:
          'Often, yes. We check what your calendar, CRM and other tools allow before we build, and we confirm in writing what will connect. If something can’t connect, you’ll know before you pay for it.',
      },
      {
        question: 'Do I need to be technical?',
        answer:
          'No. We explain decisions in plain English, handle the setup and give you a simple guide at the end. You need to know your business, and we take care of the rest.',
      },
      {
        question: 'What happens on the free strategy call?',
        answer:
          'We spend about 20 minutes on how customers find you, what happens to their inquiries and what takes up your team’s time. You leave with clear next steps and no obligation to hire us.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Start with a conversation',
    headline: [{ text: 'Tell us where customers ' }, { text: 'slip away', accent: true }],
    description:
      'In 20 minutes we’ll look at your website, your inquiries and your follow-up, and tell you what we’d fix first.',
    cta: PRIMARY_CTA,
    reassurance: 'Free, with clear next steps and no commitment.',
    hub: {
      label: 'Websites & AI',
      description: 'NivoCraft connects your website form, calendar, SMS and CRM where supported.',
      tools: [
        { name: 'Website', detail: 'Capture the inquiry', icon: '/icons/web-form.svg' },
        { name: 'Calendar', detail: 'Book appointments', icon: '/icons/google-calendar.svg' },
        { name: 'SMS', detail: 'Reminders and follow-ups', icon: '/icons/sms.svg' },
        { name: 'Your existing CRM', detail: 'Update client records', icon: '/icons/crm.svg' },
      ],
    },
  },
};
