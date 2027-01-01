import { ROUTES } from '@/config/routes';
import { type HomePageContent } from '@/types/pages/home';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';
import { FOUNDER } from './founder';

const IMAGES = '/images/case-studies/shubh-global-trade';

/**
 * Home page copy, in the order a visitor reads it. Verified facts only: NivoCraft was founded in
 * 2026, and its one published client project is Shubh Global Trade. The client is named only in
 * `website.tabs` and `website.projectLink`, which render inside the case study. Every other
 * business, message and record on the page is a labelled example.
 */
export const HOME: HomePageContent = {
  seo: {
    title: 'AI Automation & Websites for Service Businesses',
    description:
      'NivoCraft builds custom websites and AI automation for replies, booking and follow-up, as separate services for U.S. service businesses. AI consulting too.',
    openGraph: {
      title: 'NivoCraft | Websites, AI Automation & AI Consulting',
      description:
        'Websites and web apps, AI automation for routine work, and straight advice on where AI fits.',
    },
  },
  hero: {
    headline: 'Websites, web apps and automation for busy service businesses',
    description:
      'We build websites and admin panels, and automation for replies, booking and follow-up. You work directly with Dhvanil Patel, the founder. Hire us for one service or several.',
    primaryCta: DISCOVERY_CTA,
    secondaryLink: { label: 'See our client work', href: '#work' },
    monoLine: 'Founder-led · U.S. service businesses',
    websiteExample: {
      label: 'Example website',
      domain: 'lumenaesthetics.example',
      brand: 'Lumen Aesthetics',
      title: 'Consultations that fit your week',
      buttons: ['Book a consultation', 'Ask a question'],
      tiles: ['Injectables', 'Skin', 'Laser'],
    },
    chat: {
      title: 'Example automation',
      messages: [
        { from: 'customer', text: 'Any openings Saturday?' },
        { from: 'business', text: 'Yes. 10:00 AM or 2:00 PM. Which works?' },
        { from: 'status', text: 'Booked: Saturday, 10:00 AM' },
      ],
    },
  },
  credibility: {
    facts: [
      { label: 'Who builds it', value: 'Dhvanil Patel, founder' },
      { label: 'Founded', value: '2026' },
      { label: 'What we do', value: 'AI automation, websites, AI consulting' },
      { label: 'Client work', value: 'One published case study: a website and admin panel' },
    ],
    note: {
      title: 'What we don’t claim',
      text: 'We’re a young studio with one published client project. We don’t quote savings or results we haven’t measured, and we label examples as examples.',
    },
  },
  day: {
    headline: 'A day at a service business',
    description:
      'Four ordinary moments where work waits on someone. These are examples, not client results.',
    todayLabel: 'Today:',
    withLabel: 'With NivoCraft:',
    moments: [
      {
        time: '8:00 AM',
        label: 'OPENING UP',
        tag: 'Website',
        title: 'Who still needs a call back?',
        today: 'You check voicemail, email and WhatsApp to piece together yesterday’s requests.',
        solution: 'Website quote requests land in one admin list with a status and follow-up date.',
        benefit: 'One list to work from',
        artifact: {
          kind: 'log',
          title: 'Inquiries · example',
          rows: ['New · Quote request', 'Follow-up · Call today', 'Contacted · Waiting on reply'],
        },
      },
      {
        time: '12:40 PM',
        label: 'ON A PHONE',
        tag: 'Website',
        title: 'A visitor wants to ask one thing',
        today: 'They scroll for a price or a contact button, give up and close the tab.',
        solution:
          'Each service page explains the offer and puts call and quote buttons within easy reach.',
        benefit: 'An easy way to ask',
        artifact: {
          kind: 'website',
          title: 'Example service page',
          buttons: ['Request a quote', 'Call'],
        },
      },
      {
        time: '3:15 PM',
        label: 'FOLLOW-UP',
        tag: 'AI Automation',
        title: 'The quote has gone quiet',
        today: 'Someone has to remember to check back, usually after a busy week.',
        solution:
          'A short check-in you approved goes out on schedule and stops when they reply, book or opt out.',
        benefit: 'Follow-up that doesn’t rely on memory',
        artifact: {
          kind: 'message',
          title: 'Example automation',
          text: 'Hi Sam, still thinking about the quote? Happy to answer questions. Reply STOP to opt out.',
        },
      },
      {
        time: '9:47 PM',
        label: 'AFTER HOURS',
        tag: 'AI Automation',
        title: 'A question arrives after closing',
        today: 'The message sits until someone reads it the next morning.',
        solution:
          'An approved reply goes out, offers open times and passes anything unusual to your staff.',
        benefit: 'The customer hears back that evening',
        artifact: {
          kind: 'chat',
          title: 'Example automation',
          messages: [
            'Do you have time on Saturday?',
            'We do. 10:00 AM or 2:00 PM?',
            '10 please.',
            'Booked: Saturday, 10:00 AM',
          ],
        },
      },
    ],
  },
  automation: {
    chapter: '01',
    title: 'AI Automation',
    summary:
      'We build systems for routine replies, booking, follow-up and record updates. Your team keeps the decisions that need a person.',
    columns: ['Problem', 'Today', 'Automated', 'Benefit'],
    rows: [
      {
        problem: 'Missed calls',
        manual: 'Staff listen to voicemail and call back when free.',
        automated: 'A text goes back to the caller and collects what they need.',
        benefit: 'The conversation starts sooner',
      },
      {
        problem: 'Booking back-and-forth',
        manual: 'Your front desk trades messages to find a time.',
        automated: 'Customers pick an open time from your calendar and get a reminder.',
        benefit: 'Fewer messages per booking',
      },
      {
        problem: 'Typing details twice',
        manual: 'Someone copies a form into the calendar, spreadsheet and CRM.',
        automated: 'The details move between connected tools and staff are notified.',
        benefit: 'Less copying by hand',
      },
    ],
    link: { label: 'Explore AI automation', href: ROUTES.service('ai-automation') },
    blueprint: {
      headline: 'How an after-hours inquiry is handled',
      description: 'We agree each step and its limits with you before launch.',
      label: 'Example workflow',
      nodes: [
        { label: 'Inquiry arrives', detail: 'Website chat, form or text' },
        { label: 'Approved reply', detail: 'Uses only information you approve' },
        {
          label: 'Human handoff',
          detail: 'Unusual or sensitive questions go to staff with a summary',
        },
        { label: 'Calendar check', detail: 'Offers times that are free' },
        { label: 'Booked and recorded', detail: 'Confirmation sent, contact saved' },
      ],
      footnote:
        'What can connect depends on your software, plan and messaging provider’s rules. We check before quoting.',
    },
  },
  // The tabs below sit in a section labelled "Case study" (id="work"); only there may the client be named.
  website: {
    chapter: '02',
    title: 'Website Development',
    summary:
      'Custom websites and web apps for service businesses. Customers find what they need and get in touch; your team manages the work behind it.',
    link: { label: 'Explore website development', href: ROUTES.service('website-development') },
    caseStudyLabel: 'Case study',
    tabsLabel: 'Project screens',
    enlargeLabel: 'Enlarge screenshot',
    buildHeading: 'What we build',
    build: [
      {
        title: 'Business websites',
        text: 'Clear service pages with a way to call, book or ask for a quote.',
      },
      {
        title: 'Web apps and admin panels',
        text: 'Screens for managing inquiries, products and content around your process.',
      },
      { title: 'Landing pages', text: 'One offer, one page, one next step.' },
      {
        title: 'Speed, SEO and accessibility fixes',
        text: 'Find what slows or blocks visitors, then fix it in order of impact.',
      },
    ],
    howHeading: 'How we build',
    how: [
      {
        title: 'A stack we can name',
        text: 'Next.js, React and TypeScript, with n8n where tools need connecting.',
      },
      { title: 'You own it', text: 'Domain, hosting and code in your name.' },
      {
        title: 'Tested before launch',
        text: 'Checked with Lighthouse, Playwright and an accessibility review.',
      },
    ],
    tabs: [
      {
        id: 'website',
        label: 'Website',
        caption:
          'Shubh Global Trade’s home page: what they supply, where, and how to ask for a quote.',
        shot: {
          src: `${IMAGES}/website-home-hero-crop.webp`,
          alt: 'Shubh Global Trade home page with the headline, Request a quote and Call buttons, and a photo of an RO plant',
          width: 1440,
          height: 744,
          crop: { x: 0, y: 0, width: 1440, height: 744 },
          mobile: {
            src: `${IMAGES}/website-home-mobile.webp`,
            alt: 'Shubh Global Trade home page on a phone, with Request a quote and Call us buttons',
            width: 780,
            height: 1180,
          },
        },
      },
      {
        id: 'admin',
        label: 'Admin panel',
        caption: 'The owner’s dashboard opens on pending inquiries. Shown with sample data.',
        shot: {
          src: `${IMAGES}/admin-dashboard-enquiries.webp`,
          alt: 'Admin dashboard with new and monthly inquiry counts, a list of pending inquiries with call and WhatsApp buttons, and a 30-day chart',
          width: 1440,
          height: 900,
          crop: { x: 0, y: 0, width: 1440, height: 744 },
          phoneCrop: { x: 275, y: 243, width: 420, height: 360 },
        },
      },
      {
        id: 'inquiries',
        label: 'Inquiries',
        caption:
          'Each inquiry shows the request, status and follow-up date. Shown with sample data.',
        shot: {
          src: `${IMAGES}/admin-enquiry-details.webp`,
          alt: 'One inquiry opened in the admin panel, with call, WhatsApp and email buttons, the product and capacity asked for, and its status',
          width: 1440,
          height: 900,
          crop: { x: 0, y: 0, width: 1440, height: 744 },
          phoneCrop: { x: 944, y: 0, width: 496, height: 430 },
        },
      },
    ],
    projectLink: {
      label: 'Read the Shubh Global Trade case study',
      href: ROUTES.caseStudy('shubh-global-trade'),
    },
  },
  consulting: {
    chapter: '03',
    title: 'AI Consulting',
    summary:
      'Written advice on where AI can help, which tools are worth paying for and what to skip. You can take the plan to any builder.',
    sample: {
      label: 'Sample review, fictional business',
      title: 'Where AI fits: Example Aesthetics',
      rows: [
        {
          area: 'After-hours inquiries',
          verdict: 'Start here',
          note: 'Approved replies and a booking link',
        },
        {
          area: 'Review requests',
          verdict: 'Try next',
          note: 'Check whether your booking software already does it',
        },
        {
          area: 'Treatment advice chatbot',
          verdict: 'Skip',
          note: 'Clinical questions stay with your staff',
        },
      ],
    },
    receiveHeading: 'You get',
    receive: [
      'Opportunities ranked by value and effort',
      'A tool shortlist with rough running costs',
      'A first step, and what to leave alone',
    ],
    link: { label: 'Explore AI consulting', href: ROUTES.service('ai-consulting') },
  },
  medSpa: {
    headline: 'Help for the med spa front desk',
    description:
      'Patients message while your team is with clients and after you close. We set up help for routine questions and booking, and hand the rest to your staff.',
    capabilities: [
      { title: 'After-hours replies', description: 'Approved answers to routine questions.' },
      {
        title: 'Consultation booking',
        description: 'Open times from your calendar, where your software allows.',
      },
      {
        title: 'Lead follow-up',
        description: 'Check-ins that stop when someone books or opts out.',
      },
    ],
    inbox: {
      title: 'Front desk inbox · example',
      rows: [
        {
          time: '7:52 PM',
          channel: 'Instagram DM',
          message: 'How much is a consultation?',
          status: 'Approved answer sent',
        },
        {
          time: '9:47 PM',
          channel: 'Website chat',
          message: 'Anything open Saturday?',
          status: 'Booked',
        },
        {
          time: '10:15 PM',
          channel: 'Text',
          message: 'Question about a recent treatment',
          status: 'Passed to staff',
        },
      ],
    },
    link: { label: 'See how it works for med spas', href: ROUTES.industry('med-spas') },
  },
  process: {
    headline: 'How a project runs',
    description: 'Six steps, with written scope and costs before we build.',
    receiveLabel: 'You get',
    steps: [
      {
        title: 'Discovery call',
        description: 'In 20 minutes on video, you tell us what’s slowing you down.',
        receive: 'A straight answer on whether we can help.',
      },
      {
        title: 'Process review',
        description: 'We go through how the work runs today and which tools you use.',
        receive: 'A clear list of the gaps and what can connect.',
      },
      {
        title: 'Solution plan',
        description: 'We define what to build and what stays with your team.',
        receive: 'Written scope, timeline and costs.',
      },
      {
        title: 'Build',
        description: 'We build in small pieces you can review.',
        receive: 'Working previews to comment on.',
      },
      {
        title: 'Test',
        description: 'We run it with made-up customers before real ones see it.',
        receive: 'A version to approve for launch.',
      },
      {
        title: 'Launch and support',
        description: 'We launch after your approval and walk you through it.',
        receive: 'Your logins, a short guide and the agreed support.',
      },
    ],
  },
  why: {
    headline: 'Why work with NivoCraft',
    items: [
      {
        title: 'You talk to the builder',
        description: 'You work with Dhvanil from the first call to handover.',
      },
      {
        title: 'Costs in writing first',
        description:
          'Scope and every cost, third-party tools included, are agreed before work starts.',
      },
      {
        title: 'Built around your tools',
        description: 'We check what you already use before suggesting anything new.',
      },
      {
        title: 'Your accounts, your code',
        description:
          'Accounts, code and hosting are set up in your name wherever the provider allows.',
      },
      {
        title: 'People stay in charge',
        description: 'Judgment calls and sensitive questions go to your team.',
      },
    ],
  },
  founder: {
    name: FOUNDER.name,
    role: FOUNDER.role,
    photo: FOUNDER.photo,
    // Founder note, pending the owner's approval.
    paragraphs: [
      'I started NivoCraft in 2026 to build websites and automation that solve everyday business problems. Before I suggest software, I ask how your work runs today and where it gets stuck.',
    ],
    link: { label: 'More about NivoCraft', href: ROUTES.about },
  },
  faq: {
    headline: [{ text: 'Common questions' }],
    ctaPrompt: 'Have a question about your own setup?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'Which service should I start with?',
        answer:
          'Start with what costs you the most. A dated or hard-to-use site points to website work. Slow replies or manual entry point to automation. If you’re unsure where AI fits, start with consulting.',
      },
      {
        question: 'How much does a project cost?',
        answer:
          'It depends on the pages or workflows and what needs to connect. After the discovery call you get a written proposal that separates one-time, monthly and third-party costs.',
      },
      {
        question: 'How long does a project take?',
        answer:
          'It depends on the scope and tools. You get an estimated launch date in writing before work begins.',
      },
      {
        question: 'Will automation replace my front desk or office staff?',
        answer:
          'No. It takes routine replies, bookings and follow-ups off their plate. Your team can step into any conversation.',
      },
      {
        question: 'Will a redesign hurt my Google rankings?',
        answer:
          'A careful redesign lowers that risk, though no one can guarantee rankings. We list current pages, keep what brings traffic and redirect old addresses to new ones.',
      },
      {
        question: 'How do you handle customer or patient data?',
        answer:
          'We ask for the least access the work needs. For health or other sensitive information, we point out what to check, and your advisers make the compliance decisions.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Tell us what you want to fix' }],
    description:
      'Bring your website, a task your team repeats or an AI quote you’re unsure about. In 20 minutes you’ll know whether we can help.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
