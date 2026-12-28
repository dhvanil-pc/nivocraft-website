import { ROUTES } from '@/config/routes';
import { type WebsitePageContent } from '@/types/sections';

import { PRIMARY_CTA } from '../cta';

export const WEBSITE_DEVELOPMENT: WebsitePageContent = {
  seo: {
    title: 'Website Development Services for Small Businesses',
    description:
      'Website design and development for U.S. small businesses: new sites, redesigns, landing pages, web apps, maintenance, speed fixes and audits. Yours to own.',
    openGraph: {
      title: 'Website Development Services | NivoCraft',
      description:
        'Fast, clear websites that make it easy to call, book or ask for a quote, and connect to your tools.',
    },
  },
  hero: {
    headline: [
      { text: 'A small business website that ' },
      { text: 'earns the next call', accent: true },
    ],
    description:
      'People decide quickly whether to trust a business online. We design and build websites that load fast, answer the obvious questions and make the next step easy.',
    primaryCta: PRIMARY_CTA,
    secondaryCta: { label: 'Explore Our Work', href: ROUTES.caseStudies },
    assurances: ['Designed for phones first', 'You own the finished site'],
  },
  offerings: {
    headline: [{ text: 'Start new, fix what you have, ' }, { text: 'or go custom', accent: true }],
    description:
      'Website design and development for small businesses. Some need a whole new site. Others need one good page or a faster version of what’s there.',
    indexLabel: 'Website services',
    items: [
      {
        id: 'business-websites',
        headline: 'Business Website Development',
        description:
          'A complete website for your business: planned around what customers ask, written in plain language, and built to work well on every screen. We handle structure, design, development and launch.',
        example:
          'A local service company gets a page for each main service, a clear quote form and an easy way to call from a phone.',
        includes: [
          'Page plan and wording help, not just a template',
          'Contact, quote or booking path on every page',
          'Titles, descriptions and structure set up for search',
        ],
        visual: {
          type: 'site',
          site: {
            domain: 'oakridge-plumbing.example',
            brand: 'Oakridge',
            nav: ['Services', 'Areas', 'About', 'Contact'],
            title: 'Leaks fixed right, usually the same day',
            text: 'Licensed plumbers for homes and small offices.',
            button: 'Request service',
            art: 'plumbing',
            tiles: ['Repairs', 'Water heaters', 'Remodels'],
          },
        },
      },
      {
        id: 'website-redesign',
        headline: 'Website Redesign',
        description:
          'If your site feels old, confuses people or doesn’t match the business you run today, we rebuild it. We keep what works, including the pages and addresses that already bring visitors from search.',
        example:
          'A company with 40 outdated pages moves to 12 clear ones, with old links forwarded to the right place.',
        includes: [
          'Review of what to keep, merge or remove',
          'Redirects from old addresses to new ones',
          'You review the new site before it replaces the old one',
        ],
        visual: {
          type: 'redesign',
          before: ['Welcome to our website!!', 'Click here for more info', 'Fax: 555-0100'],
          after: ['What we do, in one line', 'Three main services', 'Book or call'],
        },
      },
      {
        id: 'landing-pages',
        headline: 'Landing Page Development',
        description:
          'One page with one job. Useful when you’re running ads, promoting a seasonal offer or testing a new service and don’t want visitors wandering around your main site.',
        example:
          'A spring tune-up offer gets its own page with the price, what’s included and a short booking form.',
        includes: [
          'One message, one action, no distractions',
          'Form connected to your inbox, calendar or CRM',
          'Quick to update for the next campaign',
        ],
        visual: {
          type: 'site',
          site: {
            domain: 'yourbusiness.example/spring',
            brand: 'Your Business',
            nav: [],
            title: 'Spring tune-up, $89',
            text: 'Book by April 30. Takes about an hour.',
            button: 'Book my tune-up',
            art: 'ac-unit',
            form: {
              title: 'Pick a time',
              fields: ['Name', 'Phone', 'ZIP code'],
              button: 'Book my tune-up',
            },
          },
        },
      },
      {
        id: 'custom-web-applications',
        headline: 'Custom Web Applications',
        description:
          'When spreadsheets stop working, a small custom tool can help. We build admin panels, customer request portals and internal dashboards shaped around how your team works.',
        example:
          'Staff update products, requests and photos in a simple admin panel instead of emailing a developer.',
        includes: [
          'Screens designed around your actual process',
          'Sign-in and access levels for your team',
          'Built in stages so you can use it early',
        ],
        visual: {
          type: 'admin',
          title: 'Requests',
          nav: ['Requests', 'Customers', 'Products', 'Settings'],
          columns: ['Customer', 'Request', 'Status'],
          rows: [
            ['J. Rivera', 'Quote, 3 units', 'New'],
            ['K. Osei', 'Repair', 'Scheduled'],
            ['L. Tran', 'Quote, 1 unit', 'Sent'],
            ['M. Diaz', 'Warranty', 'Closed'],
          ],
        },
      },
      {
        id: 'website-maintenance',
        headline: 'Website Maintenance',
        description:
          'Websites need care after launch: software updates, backups, small text changes and someone to notice when a form stops working. You can hand that to us and get back to business.',
        example: 'You email a new price list on Tuesday. The page is updated and checked for you.',
        includes: [
          'Software and security updates',
          'Regular checks of forms and links',
          'Small content changes on request',
        ],
        visual: {
          type: 'checklist',
          title: 'Monthly care',
          meta: 'Example report',
          rows: [
            {
              label: 'Software updates',
              detail: 'Installed and checked',
              state: 'done',
              tag: 'Done',
            },
            { label: 'Contact form test', detail: 'Message arrived', state: 'done', tag: 'Done' },
            { label: 'Broken links', detail: 'Two found and fixed', state: 'done', tag: 'Fixed' },
            {
              label: 'Holiday hours',
              detail: 'Waiting for your dates',
              state: 'now',
              tag: 'Your turn',
            },
          ],
        },
      },
      {
        id: 'speed-optimization',
        headline: 'Website Speed Optimization',
        description:
          'Slow pages lose people before they read a word. We measure your site, find what’s holding it back and fix it, then measure again so you can see the difference.',
        example:
          'A homepage loads five large photos at full size. We resize them, delay the ones below the fold and remove scripts nobody uses.',
        includes: [
          'Before and after measurements on phone and desktop',
          'Images, fonts, scripts and layout shifts',
          'A plain-English list of what changed',
        ],
        visual: {
          type: 'checklist',
          title: 'What’s slowing the page down',
          meta: 'Example review',
          rows: [
            {
              label: 'Oversized photos',
              detail: 'Five images at full camera size',
              state: 'now',
              tag: 'Fix first',
            },
            {
              label: 'Unused scripts',
              detail: 'Old chat widget still loading',
              state: 'now',
              tag: 'Fix first',
            },
            {
              label: 'Web fonts',
              detail: 'Four files where two would do',
              state: 'later',
              tag: 'Next',
            },
            { label: 'Page layout', detail: 'Stays put while loading', state: 'done', tag: 'Good' },
          ],
        },
      },
      {
        id: 'website-audit',
        headline: 'Website Audit',
        description:
          'Not sure whether you need a new site or a few repairs? An audit answers that. We go through your website the way a customer would, check the technical side and give you a list in order of importance.',
        example:
          'The audit finds that the quote form fails on iPhones. That gets fixed first, before anyone talks about a redesign.',
        includes: [
          'Clarity, mobile use, speed, search setup and accessibility',
          'What to fix first, and what can wait',
          'The report is yours, whoever does the work',
        ],
        visual: {
          type: 'checklist',
          title: 'Audit summary',
          meta: 'Example report',
          rows: [
            {
              label: 'Quote form',
              detail: 'Doesn’t send on some phones',
              state: 'now',
              tag: 'Fix first',
            },
            {
              label: 'Page titles',
              detail: 'Six pages share one title',
              state: 'later',
              tag: 'Next',
            },
            {
              label: 'Text contrast',
              detail: 'Gray text is hard to read',
              state: 'later',
              tag: 'Next',
            },
            {
              label: 'Secure connection',
              detail: 'Working on every page',
              state: 'done',
              tag: 'Good',
            },
          ],
        },
      },
    ],
  },
  standards: {
    headline: [{ text: 'Included in ' }, { text: 'every website we build', accent: true }],
    description: 'You shouldn’t have to ask for these or pay extra for them.',
    items: [
      {
        icon: 'Smartphone',
        title: 'Built for phones',
        description:
          'We design the phone version first and check pages from small phones to wide desktop screens.',
      },
      {
        icon: 'SearchCheck',
        title: 'Ready for search',
        description:
          'Clear page structure, unique titles and descriptions, a sitemap and business details search engines can read. We can’t promise rankings, and nobody honestly can.',
      },
      {
        icon: 'Gauge',
        title: 'Fast by design',
        description: 'Right-sized images, light code and no plugins you don’t need.',
      },
      {
        icon: 'Users',
        title: 'Built for accessibility',
        description:
          'Readable text, good contrast, labeled forms and full keyboard use are part of the build.',
      },
      {
        icon: 'Contact',
        title: 'Connected to your CRM',
        description: 'Form submissions can go straight into your CRM where it allows it.',
      },
      {
        icon: 'Workflow',
        title: 'Ready for automation',
        description:
          'Forms and booking steps are built so automated replies and reminders can be added now or later.',
      },
    ],
  },
  together: {
    headline: [{ text: 'A form that does more than ' }, { text: 'send an email', accent: true }],
    description:
      'On most websites, the form is where things stop. When your site is connected to automation, it’s where things start.',
    disclosure: 'Example quote request',
    steps: [
      {
        time: 'Automatic reply',
        icon: 'MessageCircle',
        title: 'The visitor hears back',
        description: 'A reply confirms the request and answers the first question.',
      },
      {
        time: 'Then',
        icon: 'Contact',
        title: 'Your CRM is updated',
        description: 'The lead is saved with the service they asked for.',
      },
      {
        time: 'Same visit',
        icon: 'CalendarCheck',
        title: 'They can book',
        description: 'Open times are offered while they’re still interested.',
      },
      {
        time: 'Two days later',
        icon: 'RotateCcw',
        title: 'Follow-up runs',
        description: 'If they went quiet, a polite check-in goes out.',
      },
    ],
  },
  ownership: {
    headline: [{ text: 'It’s your website. ' }, { text: 'Fully.', accent: true }],
    description:
      'Ask any developer who keeps the domain and the code if you part ways. Here is our answer.',
    items: [
      {
        title: 'Ownership',
        description:
          'Your domain, hosting and other accounts are set up in your name wherever possible. Once the project is paid for, the site we built for you is yours, as set out in your agreement.',
      },
      {
        title: 'Handover',
        description:
          'You receive the logins, the code and a short guide that shows how to run the site and who to call for what.',
      },
      {
        title: 'Support',
        description:
          'The support that comes with your project is written in the proposal, so you know what’s covered and for how long.',
      },
      {
        title: 'Maintenance',
        description:
          'Ongoing care is optional. You can have us do it, do it yourself or give it to someone else.',
      },
    ],
  },
  stack: {
    title: 'What it’s built with',
    description:
      'You don’t need to know any of this, but your next developer will be glad. We use widely known tools that other developers can pick up.',
    items: [
      { name: 'Next.js and React', why: 'For fast pages and custom features' },
      { name: 'TypeScript', why: 'Catches mistakes before they reach your visitors' },
      { name: 'n8n', why: 'Connects your site to calendars, messages and CRM' },
      { name: 'Playwright and Lighthouse', why: 'For testing pages, forms and speed' },
    ],
  },
  howItWorks: {
    eyebrow: 'How a project runs',
    headline: [{ text: 'You’ll always know ' }, { text: 'what happens next', accent: true }],
    description:
      'The number of pages, the content you have and what needs to connect set the price. You get it in writing before work starts.',
    steps: [
      {
        icon: 'MessageSquareText',
        title: 'Goals and content',
        description: 'We agree on who the site is for, what it must do and which pages it needs.',
      },
      {
        icon: 'LayoutDashboard',
        title: 'Design',
        description: 'You see real page designs with real wording, and tell us what to change.',
      },
      {
        icon: 'Code',
        title: 'Build and test',
        description: 'We build it, connect your tools and test on phones, tablets and desktops.',
      },
      {
        icon: 'Rocket',
        title: 'Launch and handover',
        description: 'Old links are redirected, the site goes live and you get the keys.',
      },
    ],
  },
  caseStudies: {
    headline: [{ text: 'A project you can ' }, { text: 'click through', accent: true }],
    description:
      'This website is our own work. The case study explains how it was planned, built and measured.',
    slugs: ['nivocraft-website'],
  },
  faq: {
    headline: [{ text: 'Before you ' }, { text: 'hire a developer', accent: true }],
    ctaPrompt: 'Not sure if you need a redesign or a repair?',
    ctaLabel: 'Talk Through My Website',
    items: [
      {
        question: 'Will a redesign hurt my search rankings?',
        answer:
          'It can if pages disappear or addresses change without a plan. Before launch we list your existing pages, keep the ones that bring visitors, and redirect old addresses to the closest new page. Some movement after a redesign is normal, and nobody can guarantee rankings.',
      },
      {
        question: 'Who owns the website when it’s finished?',
        answer:
          'You do. Once the project is paid for, the site we built for you is yours, and your domain and hosting accounts are in your name wherever possible. The details are in your written agreement.',
      },
      {
        question: 'How much does a website cost?',
        answer:
          'It depends on the number of pages, how much content you already have and what needs to connect. You get a written price for an agreed scope before work begins, with any third-party costs listed separately.',
      },
      {
        question: 'How long will it take?',
        answer:
          'Page count, content and feedback speed make the biggest difference. Your proposal includes a timeline with review dates, so you know when we need you.',
      },
      {
        question: 'Can you improve my current site instead of replacing it?',
        answer:
          'Often, yes. If the foundation is sound, a speed or content fix may be the better value. A website audit is a good first step, and we’ll tell you if a rebuild isn’t necessary.',
      },
      {
        question: 'Do you write the text and supply the pictures?',
        answer:
          'We help you plan and write the pages in plain language. You know your business best, so we’ll ask for facts and photos. Real photos of your team and work help visitors know what to expect.',
      },
      {
        question: 'Can I edit the website myself?',
        answer:
          'Tell us what you expect to change and how often. We can set up simple editing for things like prices, projects or announcements, or handle changes for you through maintenance.',
      },
      {
        question: 'Can my website connect to our booking software or CRM?',
        answer:
          'In many cases. Some tools offer a direct connection, others only a booking link or widget. We check yours before we quote and tell you which options are realistic.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Start with your current site',
    headline: [{ text: 'Send us your website. ' }, { text: 'We’ll be honest.', accent: true }],
    description:
      'Book a free 20-minute call and we’ll look at your site together: what works, what gets in the way and what we’d do first.',
    cta: PRIMARY_CTA,
    reassurance: 'No website yet? That’s fine too.',
    hub: {
      label: 'Your website',
      description:
        'A NivoCraft website can pass inquiries to your calendar, email and CRM where supported.',
      tools: [
        { name: 'Quote form', detail: 'Capture the request', icon: '/icons/web-form.svg' },
        { name: 'Calendar', detail: 'Offer open times', icon: '/icons/google-calendar.svg' },
        { name: 'Email', detail: 'Confirm and follow up', icon: '/icons/email.svg' },
        { name: 'Your existing CRM', detail: 'Save every lead', icon: '/icons/crm.svg' },
      ],
    },
  },
};
