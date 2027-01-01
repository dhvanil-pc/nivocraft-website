import { FOUNDER_EMAIL } from '@/config/business';
import { ROUTES } from '@/config/routes';
import { type HomePageContent } from '@/types/pages/home';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';
import { FOUNDER } from './founder';

const IMAGES = '/images/case-studies/shubh-global-trade';
const ICONS = '/icons';

/**
 * Home page copy, in the order a visitor reads it: problems, services, a worked example, client
 * proof, the med spa offer, trust, process, the founder and the call. Verified facts only:
 * NivoCraft was founded in 2026, and its one published client project is Shubh Global Trade.
 * Scenarios in the problems, demo and med spa sections are labelled examples.
 */
export const HOME: HomePageContent = {
  seo: {
    title: 'AI Automation & Websites for Service Businesses',
    description:
      'NivoCraft builds custom websites and AI automation for replies, booking and follow-up, as separate services for U.S. service businesses. AI consulting too.',
    openGraph: {
      title: 'NivoCraft | Websites, AI Automation & AI Consulting',
      description:
        'Websites that bring in inquiries. AI automation that answers them. Straight advice on where AI fits.',
    },
  },
  hero: {
    headline: 'Websites that bring in inquiries. AI automation that answers them.',
    description:
      'We build clear, custom websites for U.S. service businesses, and set up AI automation for replies, booking and follow-up. Hire us for one or both.',
    primaryCta: DISCOVERY_CTA,
    secondaryLink: { label: 'See Our Work', href: '#work' },
    facts: ['Founder-led by Dhvanil Patel', 'Free 20-minute video call'],
    visual: {
      domain: 'shubhglobaltrade.com',
      desktop: {
        src: `${IMAGES}/website-home-hero-crop.webp`,
        alt: 'Shubh Global Trade home page on a desktop: RO plants and water softeners in Ahmedabad and Gandhinagar, with Request a quote and Call buttons',
        width: 1440,
        height: 744,
      },
      mobile: {
        src: `${IMAGES}/website-home-mobile.webp`,
        alt: 'The same home page on a phone, with the headline, Request a quote and Call us buttons, and a photo of an RO plant',
        width: 780,
        height: 1180,
      },
      caption: 'Shubh Global Trade: a client website we designed and built.',
    },
  },
  problems: {
    headline: 'Where a busy week loses customers',
    description:
      'Most small businesses don’t lose customers to a competitor’s ad. They lose them in small gaps while the team is busy with the people in front of them.',
    exampleLabel: 'Example',
    items: [
      {
        id: 'visitors-leave',
        title: 'Visitors leave without getting in touch',
        scenario:
          'Someone opens your site on a phone, can’t find a clear way to ask about price, and closes the tab.',
        log: [
          { time: '12:40 PM', text: 'Services page opened on a phone' },
          { time: '12:41 PM', text: 'Scrolled looking for prices or a contact button' },
          { time: '12:41 PM', text: 'Tab closed. No call, no form.', gap: true },
        ],
      },
      {
        id: 'after-hours',
        title: 'After-hours inquiries wait until morning',
        scenario: 'A customer asks about Saturday at 9 PM, while your office is closed.',
        log: [
          { time: 'Tue 9:12 PM', text: 'Form sent: “Any openings this Saturday?”' },
          { time: 'Tue 9:12 PM', text: 'No reply. The office is closed.', gap: true },
          { time: 'Wed 10:04 AM', text: 'First reply goes out, 13 hours later', gap: true },
        ],
      },
      {
        id: 'manual-booking',
        title: 'Booking takes a string of messages',
        scenario:
          'Your front desk trades texts to find one time, while someone waits at the counter.',
        log: [
          { time: '2:05 PM', text: '“Can I come in Thursday?”' },
          { time: '2:31 PM', text: '“Thursday is full. Friday at 4?”' },
          { time: '3:10 PM', text: '“Friday is tricky. Next week?”' },
          { time: '3:12 PM', text: 'Still not booked', gap: true },
        ],
      },
      {
        id: 'forgotten-leads',
        title: 'Quotes go quiet and nobody checks back',
        scenario: 'Someone asks for a quote, doesn’t reply, and no one remembers to follow up.',
        log: [
          { time: 'May 3', text: 'Quote sent' },
          { time: 'May 10', text: 'No reply from the customer' },
          { time: 'May 24', text: 'Follow-up: none. The lead is forgotten.', gap: true },
        ],
      },
      {
        id: 'disconnected-tools',
        title: 'The same details get typed three times',
        scenario:
          'A new customer’s details go into the calendar, then a spreadsheet, then the CRM.',
        log: [
          { time: 'Calendar', text: 'Name, phone, service' },
          { time: 'Spreadsheet', text: 'Name, phone, service, typed again' },
          { time: 'CRM', text: 'Name, phone, service, typed a third time', gap: true },
        ],
      },
    ],
  },
  services: {
    headline: 'Three services. Hire one, or any mix.',
    description:
      'Each service stands on its own. Start with the gap that costs you the most, and add the rest only if you need it.',
    solvesLabel: 'Solves',
    receiveLabel: 'You receive',
    items: [
      {
        slug: 'ai-automation',
        name: 'AI Automation',
        summary:
          'Systems that answer routine inquiries, book appointments, follow up and keep your records in step.',
        solves: ['after-hours', 'manual-booking', 'forgotten-leads', 'disconnected-tools'],
        receive: [
          'Replies and reminders in wording you approve',
          'Booking, follow-up and CRM updates where your tools allow',
          'A handoff to your staff when judgment is needed',
        ],
        linkLabel: 'Explore AI automation',
        visual: {
          kind: 'flow',
          steps: [
            { icon: `${ICONS}/web-form.svg`, label: 'Inquiry from your website' },
            { icon: `${ICONS}/sms.svg`, label: 'Reply in approved wording' },
            { icon: `${ICONS}/google-calendar.svg`, label: 'Open times from your calendar' },
            { icon: `${ICONS}/crm.svg`, label: 'Contact saved to your CRM' },
            { icon: `${ICONS}/email.svg`, label: 'Follow-up if they go quiet' },
          ],
          caption: 'Example workflow. The tools depend on your accounts.',
        },
      },
      {
        slug: 'website-development',
        name: 'Website Development',
        summary:
          'A custom website that explains what you do, works on every phone and makes it easy to get in touch.',
        solves: ['visitors-leave'],
        receive: [
          'A new site or redesign built for phones first',
          'Clear ways to call, book or ask for a quote',
          'An admin panel to update pages yourself, if you need one',
        ],
        linkLabel: 'Explore website development',
        visual: {
          kind: 'devices',
          domain: 'shubhglobaltrade.com/products',
          desktop: {
            src: `${IMAGES}/website-commercial-ro-product-page.webp`,
            alt: 'Commercial RO Systems product page on a desktop, with capacity, uses, Enquire now and WhatsApp buttons',
            width: 1440,
            height: 900,
          },
          mobile: {
            src: `${IMAGES}/website-product-mobile.webp`,
            alt: 'The same product page on a phone, with Enquire now and WhatsApp us buttons above the photo',
            width: 780,
            height: 1160,
          },
          caption: 'A product page we built, on desktop and phone.',
        },
      },
      {
        slug: 'ai-consulting',
        name: 'AI Consulting',
        summary:
          'Written advice on where AI fits in your business, which tools are worth paying for and what to skip.',
        solves: ['forgotten-leads', 'disconnected-tools'],
        receive: [
          'A written review of where AI could help',
          'A tool shortlist with rough costs',
          'What to try first and what to skip',
        ],
        linkLabel: 'Explore AI consulting',
        visual: {
          kind: 'document',
          label: 'Sample review',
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
              note: 'Your booking software may already do it',
            },
            {
              area: 'Treatment advice chatbot',
              verdict: 'Skip',
              note: 'Clinical questions stay with your staff',
            },
          ],
          caption: 'Sample deliverable for a fictional business.',
        },
      },
    ],
  },
  demo: {
    headline: 'What happens to a message sent after closing',
    description:
      'Follow one request at Lumen Aesthetics, a fictional med spa. Pick any step to see what the patient and your staff see.',
    disclosure: 'Demonstration with sample data',
    stepsLabel: 'Steps in the example',
    previewTitle: 'Lumen Aesthetics',
    steps: [
      {
        time: 'Wed 9:47 PM',
        title: 'A new inquiry arrives',
        description: 'A patient writes through the website chat after the clinic has closed.',
        tool: { icon: `${ICONS}/web-form.svg`, label: 'Website chat' },
        preview: {
          kind: 'chat',
          messages: [{ from: 'Maya', text: 'Hi, do you have any openings this Saturday?' }],
        },
      },
      {
        time: 'Wed 9:47 PM',
        title: 'The system responds',
        description: 'A reply goes out within seconds, in wording the clinic approved.',
        tool: { icon: `${ICONS}/web-form.svg`, label: 'Website chat' },
        preview: {
          kind: 'chat',
          messages: [
            { from: 'Maya', text: 'Hi, do you have any openings this Saturday?' },
            {
              from: 'Lumen Aesthetics',
              text: 'Hi Maya, I can help with that. Is this for a consultation or a return visit?',
              automated: true,
            },
          ],
        },
      },
      {
        time: 'Wed 9:48 PM',
        title: 'Details are collected',
        description: 'It asks only for what booking needs, and for consent before any text.',
        tool: { icon: `${ICONS}/web-form.svg`, label: 'Website chat' },
        preview: {
          kind: 'chat',
          messages: [
            { from: 'Maya', text: 'A consultation. I’m new.' },
            {
              from: 'Lumen Aesthetics',
              text: 'Great. What mobile number should we use, and may we text you a reminder?',
              automated: true,
            },
            { from: 'Maya', text: '(555) 014-2290. Yes, that’s fine.' },
          ],
        },
      },
      {
        time: 'Wed 9:48 PM',
        title: 'Open times are offered',
        description: 'The system checks the clinic calendar and offers only times that are free.',
        tool: { icon: `${ICONS}/google-calendar.svg`, label: 'Clinic calendar' },
        preview: {
          kind: 'slots',
          day: 'Saturday',
          slots: ['9:00 AM', '10:00 AM', '11:30 AM', '2:00 PM'],
          taken: ['9:00 AM', '11:30 AM'],
          selected: '10:00 AM',
        },
      },
      {
        time: 'Wed 9:49 PM',
        title: 'Booked, or passed to staff',
        description:
          'The chosen time is booked. Anything clinical or unusual goes to a person instead.',
        tool: { icon: `${ICONS}/crm.svg`, label: 'Staff inbox' },
        preview: {
          kind: 'handoff',
          confirmation: 'Booked: Saturday, 10:00 AM, new patient consultation',
          note: 'For staff in the morning: Maya asked whether she can come in after a recent treatment elsewhere. This was not answered automatically.',
        },
      },
      {
        time: 'Fri 10:00 AM',
        title: 'A reminder is scheduled',
        description: 'Set at booking and sent the day before, so she can confirm or move it.',
        tool: { icon: `${ICONS}/sms.svg`, label: 'Text message' },
        preview: {
          kind: 'reminder',
          when: 'Scheduled for Friday, 10:00 AM',
          text: 'Hi Maya, see you tomorrow at 10:00 AM at Lumen Aesthetics. Reply C to confirm or R to reschedule.',
        },
      },
    ],
    outcome:
      'By morning, Maya has a time on the calendar and your staff have one clear note to follow up.',
  },
  project: {
    label: 'Featured client project',
    headline: 'A website and admin panel for Shubh Global Trade',
    description:
      'Shubh Global Trade supplies RO plants and water softeners in Gujarat, India. We built its public website and a custom admin panel where the owner handles quote requests and updates the site.',
    facts: [
      { term: 'Client', value: 'Shubh Global Trade' },
      { term: 'Business', value: 'RO plant and water softener supplier' },
      { term: 'Location', value: 'Gujarat, India' },
    ],
    challengeLabel: 'The challenge',
    challenge:
      'Inquiries arrived by phone, WhatsApp and email, with no single list of who had been called back. Every small change to the website needed a developer.',
    builtLabel: 'What we developed',
    built: [
      'A customer-facing website with product pages and a quote form',
      'A custom admin panel the owner runs the site from',
      'Inquiry management with status and follow-up dates',
      'Product management with a live preview',
    ],
    tabsLabel: 'Project screens',
    tabs: [
      {
        id: 'website',
        label: 'Website',
        shot: {
          src: `${IMAGES}/website-home-hero-crop.webp`,
          alt: 'Shubh Global Trade home page with the headline, Request a quote and Call buttons, and a photo of an RO plant',
          width: 1440,
          height: 744,
          caption: 'The home page says what the business supplies and where, with a quote button.',
          crop: { x: 0, y: 0, width: 1440, height: 744 },
          // Headline and quote button, with the edge of the plant photo.
          phoneCrop: { x: 60, y: 120, width: 600, height: 600 },
        },
      },
      {
        id: 'admin',
        label: 'Admin panel',
        shot: {
          src: `${IMAGES}/admin-dashboard-enquiries.webp`,
          alt: 'Admin dashboard with new and monthly inquiry counts, a list of pending inquiries with call and WhatsApp buttons, and a 30-day chart',
          width: 1440,
          height: 900,
          caption:
            'The dashboard opens on pending inquiries, with call and WhatsApp buttons. Sample data.',
          crop: { x: 0, y: 0, width: 1440, height: 744 },
          phoneCrop: { x: 275, y: 243, width: 420, height: 420 },
        },
      },
      {
        id: 'inquiries',
        label: 'Inquiry management',
        shot: {
          src: `${IMAGES}/admin-enquiry-details.webp`,
          alt: 'One inquiry opened in the admin panel, with call, WhatsApp and email buttons, the product and capacity asked for, and its status',
          width: 1440,
          height: 900,
          caption:
            'Each inquiry shows what was asked for, its status and a follow-up date. Sample data.',
          crop: { x: 0, y: 0, width: 1440, height: 744 },
          phoneCrop: { x: 944, y: 0, width: 496, height: 496 },
        },
      },
    ],
    enlargeLabel: 'Enlarge screenshot',
    link: { label: 'View Full Case Study', href: ROUTES.caseStudy('shubh-global-trade') },
  },
  medSpa: {
    headline: 'Built for med spa front desks',
    description:
      'Patients message while your team is with clients, and after you close. We set up help for the routine questions and bookings, and your staff keep everything that needs a person.',
    photo: {
      src: '/images/home/hero-front-desk-consultation.webp',
      alt: 'A receptionist greeting a patient at a med spa front desk',
      width: 1254,
      height: 1254,
    },
    scenario: {
      label: 'Example',
      time: 'Thursday, 9:47 PM. Clinic closed.',
      text: '“Do you have a consultation this Saturday?”',
      outcome: 'An approved reply offers two open times, and the patient books one.',
    },
    capabilities: [
      {
        title: 'After-hours inquiry handling',
        description: 'Approved replies to routine questions. Clinical ones go to your staff.',
      },
      {
        title: 'Appointment booking',
        description: 'Open consultation times from your calendar, where your software allows.',
      },
      {
        title: 'Follow-up automation',
        description: 'A short check-in with quiet leads that stops when they book or opt out.',
      },
    ],
    websiteLine:
      'Need a new clinic website too? We design and build those as well, with treatment pages and booking built in.',
    link: { label: 'See how it works for med spas', href: ROUTES.industry('med-spas') },
  },
  why: {
    headline: 'Why work with NivoCraft',
    description: 'A founder-led studio with a few habits we don’t bend on.',
    items: [
      {
        icon: 'MessageSquareText',
        title: 'You talk to the person building it',
        description: 'You work with Dhvanil from the first call to handover. No account managers.',
      },
      {
        icon: 'Workflow',
        title: 'Built around how you already work',
        description: 'We learn your process and your tools before we suggest any software.',
      },
      {
        icon: 'FileText',
        title: 'Scope and costs in writing',
        description:
          'Deliverables, timeline and every cost, third-party tools included, agreed before work starts.',
      },
      {
        icon: 'UserCheck',
        title: 'People stay in charge',
        description:
          'Routine work runs on its own. Judgment calls and anything sensitive go to your team.',
      },
    ],
    handover: {
      title: 'What you keep at handover',
      items: [
        'Domain and hosting in your name',
        'Logins for every account we set up',
        'A short guide to running it day to day',
        'The support we agreed on',
      ],
      note: 'Set up in your name wherever the provider allows.',
    },
  },
  process: {
    headline: 'How a project runs',
    description: 'Four steps, and you approve each one before the next begins.',
    receiveLabel: 'You get',
    steps: [
      {
        title: 'Discovery Call',
        description: 'In 20 minutes, you tell us what’s slowing you down.',
        receive: 'A straight answer on whether we can help.',
      },
      {
        title: 'Scope and Planning',
        description: 'We map the work and confirm what your tools can connect to.',
        receive: 'A written scope with deliverables, timeline and costs.',
      },
      {
        title: 'Design, Build and Review',
        description: 'We build in small steps and test with made-up customers.',
        receive: 'Working pieces to review before launch.',
      },
      {
        title: 'Launch and Handover',
        description: 'We launch after your approval and walk you through it.',
        receive: 'Your logins, a short guide and the agreed support.',
      },
    ],
  },
  founder: {
    headline: 'Meet the founder',
    name: FOUNDER.name,
    role: FOUNDER.role,
    // First-person note drawn from the About page, pending the founder's approval.
    paragraphs: [
      'I’m Dhvanil Patel. I started NivoCraft in 2026 to build websites and AI automation, and to give practical AI advice, for U.S. service businesses.',
      'You work with me from the first call to handover. Before I suggest any software, I ask how your business runs today: who answers inquiries, where details get copied and what slips through.',
      'Then I explain each decision in plain English and put the scope and costs in writing. If something isn’t worth the money, I’ll tell you before you pay for it.',
    ],
    facts: [
      { term: 'Founded', value: 'NivoCraft, 2026' },
      { term: 'Builds', value: 'Websites, admin panels, AI automation' },
    ],
    link: { label: 'More about NivoCraft', href: ROUTES.about },
    email: FOUNDER_EMAIL,
    emailLabel: 'Email me directly',
    photo: FOUNDER.photo,
  },
  faq: {
    headline: [{ text: 'Common questions' }],
    ctaPrompt: 'Have a question about your own setup?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'What kinds of businesses do you work with?',
        answer:
          'U.S. service businesses. Med spas are our featured industry. We also work with other businesses that depend on inquiries and appointments, such as clinics and local professional firms.',
      },
      {
        question: 'Which service should I start with?',
        answer:
          'Start with what costs you the most. If your website is dated or hard to use on a phone, start with the website. If replies, booking or data entry take too much time, start with AI automation. If you’re unsure where AI fits, start with consulting.',
      },
      {
        question: 'How much does a project cost?',
        answer:
          'It depends on the number of pages or workflows and what needs to connect. After the discovery call you get a written proposal that separates one-time, monthly and third-party costs.',
      },
      {
        question: 'How long does a project take?',
        answer:
          'It depends on the scope and the tools involved. You get an estimated launch date in writing before work begins.',
      },
      {
        question: 'Will it work with the software I already use?',
        answer:
          'Often, yes. We check what your software and plan allow before quoting, and tell you in writing what can connect.',
      },
      {
        question: 'Can you help after launch?',
        answer:
          'Yes. Support is agreed as part of your plan, and website care is available if you want us to look after your site.',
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
