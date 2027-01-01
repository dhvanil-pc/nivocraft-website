import { ROUTES } from '@/config/routes';
import { type WebsitePage } from '@/types/pages/services';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

/** Offering ids are anchors that the menus link to, so keep them stable. */
export const WEBSITE_DEVELOPMENT: WebsitePage = {
  seo: {
    title: 'Website Development for Small Businesses',
    description:
      'Custom website development for U.S. service businesses: fast, mobile-friendly sites, redesigns and landing pages with clear ways to call, book or ask for a quote.',
    openGraph: {
      title: 'Website Development for Small Businesses | NivoCraft',
      description:
        'Fast, clear websites that explain what you do and make it easy to get in touch.',
    },
  },
  service: { name: 'Website development services', type: 'Website design and development' },
  hero: {
    headline: [{ text: 'Website development for small service businesses' }],
    description:
      'We plan, write, design and build fast websites that explain what you do in plain words and make it easy to call, book or ask for a quote. You own the site, the domain and the code.',
    primaryCta: DISCOVERY_CTA,
  },
  example: {
    domain: 'lumen-aesthetics.example',
    brand: 'Lumen Aesthetics',
    nav: ['Treatments', 'Our team', 'Visit us'],
    title: 'Feel like yourself, well rested',
    text: 'Start with a free consultation. No pressure, just a plan.',
    button: 'Book a consultation',
    tiles: ['Injectables', 'Skin', 'Laser'],
    caption: 'Example website, fictional business',
  },
  views: {
    label: 'Two sides of one client website',
    items: [
      {
        id: 'customers',
        tab: 'What customers see',
        image: {
          src: '/images/case-studies/shubh-global-trade/website-commercial-ro-product-page.webp',
          alt: 'Commercial RO Systems product page showing 50 to 500 LPH, key features and Enquire now and WhatsApp buttons',
          width: 1440,
          height: 900,
        },
        visibleHeight: 850,
        phoneCrop: { x: 838, y: 232, width: 484, height: 515 },
        caption: 'Product pages show capacity, typical uses and how to get in touch.',
      },
      {
        id: 'owner',
        tab: 'What the owner edits',
        image: {
          src: '/images/case-studies/shubh-global-trade/admin-product-editor-live-preview.webp',
          alt: 'Product editor for Commercial RO Systems with a Write with AI button and a live preview of the product card',
          width: 1440,
          height: 900,
        },
        visibleHeight: 900,
        phoneCrop: { x: 1022, y: 139, width: 395, height: 695 },
        caption:
          'Editing a product with a live preview of the card. Admin panel shown with sample data.',
      },
    ],
  },
  project: {
    label: 'Case study',
    headline: 'A client website with quote requests',
    description:
      'A product website and private admin panel for a water treatment supplier, with local pages, a quote form and an inquiry inbox.',
    link: { label: 'See the client project', href: ROUTES.caseStudy('shubh-global-trade') },
  },
  offerings: {
    headline: 'Start new, fix what you have, or go custom',
    description:
      'Some businesses need a whole new site. Others need one good page or a faster version of what’s there.',
    featured: ['business-websites', 'custom-web-applications', 'website-redesign'],
    groups: [
      {
        id: 'group-build',
        name: 'Build',
        intro: 'For when you need a new site, a campaign page or a tool your team signs in to.',
        items: [
          {
            id: 'business-websites',
            headline: 'Business websites',
            description:
              'A complete site for a service business: home, service pages, location or service-area pages, about and contact, planned around how people choose a provider like you.',
            example:
              'A local service company gets a page for each main service, a clear quote form and an easy way to call from a phone.',
            includes: [
              'Page plan and wording help, not just a template',
              'Contact, quote or booking path on every page',
              'Titles, descriptions and structure set up for search',
            ],
          },
          {
            id: 'landing-pages',
            headline: 'Landing pages',
            description:
              'One focused page for an ad campaign, offer or season, with a single next step and tracking that shows whether it pays off.',
            example:
              'A spring consultation offer gets its own page with what’s included and a short booking form.',
            includes: [
              'One message, one action, no distractions',
              'Form connected to your inbox, calendar or CRM',
              'Quick to update for the next campaign',
            ],
          },
          {
            id: 'custom-web-applications',
            headline: 'Custom web applications',
            description:
              'Simple portals, intake forms, dashboards and admin tools when off-the-shelf software doesn’t fit the way you work.',
            example:
              'Staff update products, requests and photos in a simple admin panel instead of emailing a developer.',
            includes: [
              'Screens designed around your actual process',
              'Sign-in and access levels for your team',
              'Built in stages so you can use it early',
            ],
          },
        ],
      },
      {
        id: 'group-improve',
        name: 'Improve',
        intro: 'For a site that is dated, slow or hard to use.',
        items: [
          {
            id: 'website-redesign',
            headline: 'Website redesign',
            description:
              'Replace a dated or slow site without losing what already works. We map old pages to new ones and set up redirects to help protect your links and rankings.',
            example:
              'A company with 40 outdated pages moves to 12 clear ones, with old links forwarded to the right place.',
            includes: [
              'Review of what to keep, merge or remove',
              'Redirects from old addresses to new ones',
              'You review the new site before it replaces the old one',
            ],
          },
          {
            id: 'website-audit',
            headline: 'Website audit',
            description:
              'A plain-English list of what to fix first across speed, search, clarity and conversion, ranked by effort and impact.',
            example:
              'The audit finds that the quote form fails on iPhones. That gets fixed first, before anyone talks about a redesign.',
            includes: [
              'Clarity, mobile use, speed, search setup and accessibility',
              'What to fix first, and what can wait',
              'The report is yours, whoever does the work',
            ],
          },
          {
            id: 'speed-optimization',
            headline: 'Speed optimization',
            description:
              'We measure what slows your pages, such as heavy images, scripts and fonts, fix it and show you the before and after numbers.',
            example:
              'A homepage loads five large photos at full size. We resize them, delay the ones below the fold and remove scripts nobody uses.',
            includes: [
              'Before and after measurements on phone and desktop',
              'Images, fonts, scripts and layout shifts',
              'A plain-English list of what changed',
            ],
          },
        ],
      },
      {
        id: 'group-maintain',
        name: 'Maintain',
        intro: 'For a live site that needs updates, checks and small changes.',
        items: [
          {
            id: 'website-maintenance',
            headline: 'Website care',
            description:
              'Content updates, security and dependency updates, uptime checks and small improvements, if you want us to look after it.',
            example:
              'You email a new price list on Tuesday. The page is updated and checked for you.',
            includes: [
              'Software and security updates',
              'Regular checks of forms and links',
              'Small content changes on request',
            ],
          },
        ],
      },
    ],
  },
  included: {
    headline: 'Included with every build',
    description: 'These come with every build.',
    items: [
      'Pages written around what your customers search for',
      'Fast loading on phones, checked before launch',
      'Click-to-call, booking or quote request on every page',
      'Titles, descriptions, sitemap and structured data set up',
      'Readable contrast, keyboard access and descriptive image text',
      'Analytics so you can see where inquiries come from',
      'Forms connected to your email, calendar or CRM',
      'Domain, hosting and code in your name',
    ],
  },
  review: {
    headline: 'What you review and approve',
    items: [
      'The page list, search terms and draft copy, before we design',
      'Working pages on a private link, on your own phone, over two review rounds',
      'Every fact on the site, before launch',
      'The finished site, before it goes live or replaces the old one',
    ],
    stack:
      'Built with Next.js, React and TypeScript, connected to your calendar, CRM or booking tool with n8n where needed, and checked with Lighthouse, Playwright and an accessibility review. The code sits in your repository and the hosting in your account.',
    link: {
      label: 'Need the site to book and follow up too? See AI automation',
      href: ROUTES.service('ai-automation'),
    },
  },
  faq: {
    headline: [{ text: 'Website development questions' }],
    ctaPrompt: 'Not sure if you need a redesign or a repair?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'How much does a small business website cost?',
        answer:
          'It depends on the number of pages, how much copy we write and what needs to connect. You get a fixed written quote after the discovery call, with hosting and other ongoing costs listed separately.',
      },
      {
        question: 'Do you write the content?',
        answer:
          'Yes, if you want us to. We interview you, draft the copy around what your customers search for and ask you to check every fact before launch.',
      },
      {
        question: 'Will a redesign hurt my Google rankings?',
        answer:
          'Not if it’s done carefully. We list your current pages, keep the ones that bring traffic, and redirect old addresses to new ones to help protect your links and rankings.',
      },
      {
        question: 'Can you connect my booking system or CRM?',
        answer:
          'In many cases. Some tools offer a direct connection, others only a booking link or widget. We check yours before quoting and tell you which options are realistic.',
      },
      {
        question: 'Do I own the website?',
        answer:
          'Yes. The domain, hosting account and code are yours. If you ever move to another developer, they can pick it up.',
      },
      {
        question: 'Do you use WordPress or a website builder?',
        answer:
          'We build custom sites with Next.js. If a builder you already use suits you better, we’ll say so on the call.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Let’s look at your current site together' }],
    description:
      'Share your website on the call. We’ll point out what’s costing you inquiries and what a rebuild or a few fixes would involve.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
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
