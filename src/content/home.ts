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
      'NivoCraft builds AI automation and fast websites, and gives practical AI advice, for U.S. service businesses such as med spas and HVAC companies.',
    openGraph: {
      title: 'NivoCraft | AI Automation, Websites & AI Consulting',
      description:
        'Automations that answer, book and follow up. Websites that bring in calls. Straight advice on where AI fits.',
    },
  },
  hero: {
    eyebrow: 'For U.S. service businesses',
    headline: [
      { text: 'AI automation and websites that ' },
      { text: 'answer, book and follow up for you.', accent: true },
    ],
    description:
      'We build websites that turn visitors into calls and quote requests, and automations that reply, book and follow up while your team is busy. You get more booked work without more admin.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'See What We Do', href: '#services' },
    assurances: ['Free 20-minute video call', 'Med spas and HVAC companies first'],
  },
  problems: {
    eyebrow: 'Problems we solve',
    headline: [
      { text: 'Where small service businesses ' },
      { text: 'lose time and customers', accent: true },
    ],
    description: 'If two or three of these sound like last week, a 20-minute call is worth it.',
    items: [
      {
        icon: 'Moon',
        problem: 'Calls and messages after hours',
        detail: 'People reach out at night and on weekends, and book whoever answers first.',
        fix: 'An automatic reply in minutes that collects the details and offers a time or a callback.',
      },
      {
        icon: 'RotateCcw',
        problem: 'Leads nobody followed up with',
        detail: 'A quote request or consultation inquiry gets one reply, then goes quiet.',
        fix: 'A follow-up sequence that stops as soon as the person books or opts out.',
      },
      {
        icon: 'Smartphone',
        problem: 'A website that undersells good work',
        detail: 'It looks dated, loads slowly on a phone and hides the phone number.',
        fix: 'A clear, fast site where every page points to one next step.',
      },
      {
        icon: 'Repeat',
        problem: 'The same details typed into three tools',
        detail: 'Forms, calendar, CRM and spreadsheets that don’t talk to each other.',
        fix: 'Workflows that move the information once, correctly, and tell the right person.',
      },
      {
        icon: 'Search',
        problem: 'Not sure which AI tools are worth it',
        detail: 'Every software vendor now sells AI, and the quotes are hard to compare.',
        fix: 'A written review of where AI fits your business, with tools and costs compared.',
      },
    ],
  },
  services: {
    eyebrow: 'Services',
    headline: [{ text: 'Three ways ' }, { text: 'we help', accent: true }],
    description:
      'You can start with any one of them. They also fit together: advice tells you what to build, the website brings people in, and automation looks after them once they arrive.',
    lanes: [
      {
        slug: 'ai-automation',
        title: 'AI Automation',
        description:
          'Systems that reply to new inquiries in minutes, offer open times, send reminders, follow up with quiet leads and keep your CRM current. Your team steps in where judgment is needed.',
        points: [
          'Missed-call text back',
          'Booking and reminders',
          'Lead follow-up',
          'CRM and workflow automation',
        ],
        linkLabel: 'AI automation services',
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
      {
        slug: 'website-development',
        title: 'Website Development',
        description:
          'Fast, custom websites that explain what you do in plain words and make it easy to call, book or ask for a quote. Built to be found on Google and simple to update.',
        points: [
          'New websites and redesigns',
          'Landing pages',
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
          'Practical advice before you spend: where AI can save time in your business, which tools are worth it, what to leave alone and what to try first. You get it in writing.',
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
    eyebrow: 'How it works in practice',
    headline: [{ text: 'A missed call ' }, { text: 'at an HVAC company', accent: true }],
    description: 'An illustration of the kind of workflow we build, not a client record.',
    disclosure: 'Example',
    steps: [
      {
        time: '6:42 PM',
        icon: 'PhoneMissed',
        title: 'Call goes unanswered',
        description: 'The office is closed and the on-call tech is on a job.',
      },
      {
        time: '6:43 PM',
        icon: 'MessageSquareText',
        title: 'Text goes out automatically',
        description: 'The caller gets a text with a link to describe the problem.',
      },
      {
        time: '6:47 PM',
        icon: 'ClipboardList',
        title: 'Details collected',
        description: 'Address, system type and how urgent it is, saved to the CRM.',
      },
      {
        time: '6:48 PM',
        icon: 'BellRing',
        title: 'Right person alerted',
        description: 'Urgent jobs go to the on-call tech. The rest wait for the morning list.',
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
    body: 'We start with where you lose time or customers, then build the smallest system that fixes it: a site that brings in enquiries, an inbox that tracks every reply, or a workflow that books and reminds on its own. One accountable contact from the first call to handover.',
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
          'U.S. service businesses that rely on calls, inquiries and appointments. We focus on med spas and HVAC companies first, and we’re happy to talk with similar businesses such as clinics, home services and local professional firms.',
      },
      {
        question: 'Which service should I start with?',
        answer:
          'If customers can’t find you or don’t trust what they see, start with the website. If inquiries come in but slip through, start with automation. If you’re unsure where AI fits or you’re comparing vendor quotes, start with consulting. The discovery call is there to work that out.',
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
    headline: [{ text: 'Tell us what’s ' }, { text: 'slowing you down', accent: true }],
    description:
      'In 20 minutes we’ll look at your inquiries, website or workflow together, and you’ll leave with a clear next step, whether or not you work with us.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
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
