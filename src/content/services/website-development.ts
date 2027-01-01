import { ROUTES } from '@/config/routes';
import { type WebsitePageContent } from '@/types/sections';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from '../cta';

/** Offering ids are anchors that the menus link to, so keep them stable. */
export const WEBSITE_DEVELOPMENT: WebsitePageContent = {
  seo: {
    title: 'Website Development for Small Businesses',
    description:
      'Custom website development for U.S. service businesses: fast, mobile-friendly sites, redesigns and landing pages that bring in calls, bookings and quotes.',
    openGraph: {
      title: 'Website Development for Small Businesses | NivoCraft',
      description:
        'Fast, clear websites that explain what you do and make it easy to get in touch.',
    },
  },
  service: { name: 'Website development services', type: 'Website design and development' },
  hero: {
    headline: [
      { text: 'Website development for ' },
      { text: 'small service businesses', accent: true },
    ],
    description:
      'We plan, write, design and build fast websites that explain what you do in plain words and make it easy to call, book or ask for a quote. You own the site, the domain and the code.',
    primaryCta: DISCOVERY_CTA,
    secondaryCta: { label: 'See a Client Project', href: ROUTES.caseStudy('shubh-global-trade') },
    assurances: ['Designed for phones first', 'You own the finished site'],
  },
  offerings: {
    eyebrow: 'What we build',
    headline: [{ text: 'Start new, fix what you have, ' }, { text: 'or go custom', accent: true }],
    description:
      'Some businesses need a whole new site. Others need one good page or a faster version of what’s there.',
    indexLabel: 'Website services',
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
        headline: 'Website redesign',
        description:
          'Replace a dated or slow site without losing what already works. We map old pages to new ones and set up redirects so search rankings and links carry over.',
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
        headline: 'Landing pages',
        description:
          'One focused page for an ad campaign, offer or season, with a single next step and tracking that shows whether it pays off.',
        example:
          'A spring cleanup offer gets its own page with the price, what’s included and a short booking form.',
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
            title: 'Spring yard cleanup, $89',
            text: 'Book by April 30. Takes about an hour.',
            button: 'Book my cleanup',
            art: 'garden',
            form: {
              title: 'Pick a time',
              fields: ['Name', 'Phone', 'ZIP code'],
              button: 'Book my cleanup',
            },
          },
        },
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
        headline: 'Website care',
        description:
          'Content updates, security and dependency updates, uptime checks and small improvements, if you want us to look after it.',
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
  included: {
    eyebrow: 'In every build',
    headline: [{ text: 'What every website ' }, { text: 'includes', accent: true }],
    description: 'These aren’t add-ons. A site without them costs you customers.',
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
  howItWorks: {
    eyebrow: 'How a website project runs',
    headline: [{ text: 'Four steps, with ' }, { text: 'your review at each one', accent: true }],
    steps: [
      {
        icon: 'CalendarCheck',
        title: 'Discovery call',
        description: 'Your customers, your competitors and what the site must do, in 20 minutes.',
      },
      {
        icon: 'FileText',
        title: 'Plan and write',
        description: 'Page list, search terms and draft copy for your review.',
      },
      {
        icon: 'LayoutDashboard',
        title: 'Design and build',
        description:
          'Two review rounds. You review working pages on a private link, on your own phone.',
      },
      {
        icon: 'Rocket',
        title: 'Launch and hand over',
        description: 'Speed, forms and search setup checked; logins and a guide handed over.',
      },
    ],
  },
  caseStudies: {
    eyebrow: 'Client work',
    headline: [{ text: 'A website that ' }, { text: 'brings in quote requests', accent: true }],
    description:
      'A product website and private admin panel for a water treatment company: pages that rank locally, quote requests with the right details and an inbox the owner runs alone.',
    slugs: ['shubh-global-trade'],
    link: {
      label: 'Need the site to book and follow up too? See AI automation',
      href: ROUTES.service('ai-automation'),
    },
  },
  stack: {
    title: 'Built with widely used tools',
    description:
      'You don’t need to know any of this. It matters because any competent developer can pick up the site later.',
    items: [
      { name: 'Framework', why: 'Next.js, React and TypeScript' },
      { name: 'Connections', why: 'n8n and your calendar, CRM or booking tool' },
      { name: 'Quality checks', why: 'Lighthouse, Playwright and an accessibility review' },
      { name: 'Ownership', why: 'Code in your repository, hosting in your account' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    headline: [{ text: 'Website development ' }, { text: 'questions', accent: true }],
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
          'Not if it’s done carefully. We list your current pages, keep the ones that bring traffic, and redirect old addresses to new ones so links and rankings carry over.',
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
          'We build custom sites with Next.js, which keeps them fast and secure. If a builder you already use suits you better, we’ll say so on the call.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Discovery call',
    headline: [{ text: 'Let’s look at ' }, { text: 'your current site together', accent: true }],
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
