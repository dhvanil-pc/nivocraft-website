import { type CaseStudy } from '@/types/content';

const IMAGES = '/images/case-studies/shubh-global-trade';

/**
 * Client project, published with the owner's approval (31 December 2026). Facts come from the live
 * site (shubhglobaltrade.com) and the project's own code and handover guide. Website screenshots
 * are of the live site. Admin screenshots come from a local copy running on sample data, so they
 * show no real customer; never show or name the panel's address. The client's own claims (years in
 * business, clients served, certifications) are theirs and are not restated as NivoCraft results.
 */
export const SHUBH_GLOBAL_TRADE: CaseStudy = {
  slug: 'shubh-global-trade',
  status: 'published',
  title: 'Shubh Global Trade: Website and Custom Admin Panel',
  industry: 'Water treatment: RO plants and water softeners',
  category: 'website-development',
  label: 'Client project',
  disclosure:
    'Shubh Global Trade is a real client, shown with their permission. Website screenshots are of the live site. Admin panel screenshots use sample enquiries, so no customer details appear.',
  summary:
    'A fast product website that turns searches into quote requests, plus a private admin panel where the owner answers every enquiry and updates the whole site without a developer.',
  featured: {
    image: {
      src: `${IMAGES}/website-home-ro-plants-gandhinagar.webp`,
      alt: 'Shubh Global Trade home page: RO plants and water softeners in Ahmedabad and Gandhinagar, with a technician beside an RO plant',
      width: 1440,
      height: 900,
    },
  },
  overview: [
    'Shubh Global Trade supplies, installs and services RO plants, water softeners and pressure pumps in Gandhinagar, Ahmedabad and across Gujarat, from small home purifiers to industrial plants of 50,000 litres per hour.',
    'Buyers search for a system by size and use: a hotel kitchen, a school, a factory line. The business needed a site that answers those questions in plain words, ranks for local searches and turns a visit into a phone call, a WhatsApp message or a quote request with the right details.',
    'The owner also needed to run it alone: see every enquiry in one place, follow up on time, and change products, photos, opening hours and search text without waiting for a developer.',
  ],
  challenges: [
    {
      title: 'Buyers shop by capacity',
      detail:
        'Customers compare systems by capacity (LPH), and a vague product list loses them to a competitor.',
      solvedBy: 0,
    },
    {
      title: 'Enquiries scattered everywhere',
      detail:
        'Enquiries came by phone, WhatsApp and email, with no single list of who had been called back.',
      solvedBy: 2,
    },
    {
      title: 'A developer for every change',
      detail: 'Every small change, such as a new photo or opening hours, needed a developer.',
      solvedBy: 3,
    },
    {
      title: 'Crowded local search',
      detail:
        'Local search for Gandhinagar and Ahmedabad is competitive, so each page needed its own clear title, description and structured data.',
      solvedBy: 4,
    },
    {
      title: 'Visitors on phones',
      detail: 'Most visitors arrive on a phone, often on a slow connection.',
    },
  ],
  solution: [
    {
      title: 'Product pages sized the way buyers think',
      description:
        'Every range has its capacity in the headline (for example 50 to 500 LPH), where it is used, the key specifications, a sizing table and answers to the questions people ask before they buy.',
    },
    {
      title: 'Three ways to ask, one tap away',
      description:
        'Each page offers a quote form, a call button and a WhatsApp message written for that product. The quote form arrives filled with the product the visitor was reading about.',
    },
    {
      title: 'An enquiry inbox the owner works from',
      description:
        'Each request lands in the admin panel and in up to three email inboxes. The owner calls or messages from the list, marks it Contacted, Follow-up or Closed, sets a follow-up date and exports the list to Excel.',
    },
    {
      title: 'A panel that edits the whole site',
      description:
        'Products, models, services, project photos, client logos, FAQs, blog posts, contact details and hours are all edited in one place, with a live preview, hide and show switches, drag to reorder and undo.',
    },
    {
      title: 'Search settings without code',
      description:
        'The owner sees how each page appears in Google and can change its title and description. Pages carry local business, breadcrumb and website structured data, and there are pages for Gandhinagar and Ahmedabad.',
    },
    {
      title: 'Writing help and a blog that publishes itself',
      description:
        'A “Write with AI” button suggests product and blog text from a few words, and the owner chooses what to keep. Posts can be saved as drafts or scheduled for a day and time.',
    },
  ],
  implementation: [
    {
      title: 'Facts first',
      description:
        'We collected the real product ranges, capacities, services, photos and contact details from the owner, and wrote down every open question before writing a page.',
    },
    {
      title: 'Pages built for search and phones',
      description:
        'Each page got one job, its own title and description, structured data and fast-loading images, and was checked on a phone-sized screen first.',
    },
    {
      title: 'The admin panel around a daily routine',
      description:
        'We designed the panel around the owner’s five-minute daily check: open the Dashboard, answer pending enquiries, mark them done. Then we added the editing screens behind it.',
    },
    {
      title: 'Tested with a stand-in database',
      description:
        'Automated browser tests run the whole site and panel against a stand-in database and email service, so no real customer was ever contacted during testing.',
    },
    {
      title: 'Security and handover',
      description:
        'The panel sits at a private address with a sign-in lockout after repeated wrong passwords. Accounts are in the owner’s name, and the handover includes a plain-English guide, monthly checklist and backup steps.',
    },
  ],
  tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Resend', 'Google Gemini'],
  screenshots: [
    {
      src: `${IMAGES}/website-commercial-ro-product-page.webp`,
      alt: 'Commercial RO Systems product page showing 50 to 500 LPH, key features and Enquire now and WhatsApp buttons',
      width: 1440,
      height: 900,
      caption: 'A product page: capacity in the headline and three ways to ask.',
      illustrates: 0,
    },
    {
      src: `${IMAGES}/website-quote-request-form.webp`,
      alt: 'Request a quote form asking what you need, size, location, name and phone, with tips on estimating capacity',
      width: 1440,
      height: 900,
      caption: 'The quote form, with help for choosing the right size.',
      illustrates: 1,
    },
    {
      src: `${IMAGES}/admin-dashboard-enquiries.webp`,
      alt: 'Admin dashboard with new and monthly enquiry counts, pending enquiries with call and WhatsApp buttons, and a 30-day enquiry chart',
      width: 1440,
      height: 900,
      caption: 'The admin Dashboard: today’s enquiries first (sample data).',
      illustrates: 2,
    },
    {
      src: `${IMAGES}/admin-enquiry-inbox.webp`,
      alt: 'Enquiries list with status tabs New, Contacted, Follow-up and Closed, search, and an Export CSV button',
      width: 1440,
      height: 900,
      caption: 'Every enquiry in one list, by status (sample data).',
      illustrates: 2,
    },
    {
      src: `${IMAGES}/admin-enquiry-details.webp`,
      alt: 'An enquiry opened beside the list, with Call, WhatsApp and Email buttons, the product and capacity asked for, status and a follow-up date',
      width: 1440,
      height: 900,
      caption: 'One enquiry: call back, set the status, plan a follow-up (sample data).',
      illustrates: 2,
    },
    {
      src: `${IMAGES}/admin-product-editor-live-preview.webp`,
      alt: 'Product editor for Commercial RO Systems with a Write with AI button and a live preview of the product card',
      width: 1440,
      height: 900,
      caption: 'Editing a product with a live preview of the card.',
      illustrates: 3,
    },
    {
      src: `${IMAGES}/admin-seo-settings.webp`,
      alt: 'SEO Settings listing each page as it appears in Google, with an Edit button for its title and description',
      width: 1440,
      height: 900,
      caption: 'Search settings: how each page appears in Google.',
      illustrates: 4,
    },
  ],
  previews: [],
  outcomes: [],
  relatedServices: [
    {
      service: 'website-development',
      offeringIds: ['business-websites', 'custom-web-applications'],
    },
    { service: 'ai-automation', offeringIds: ['workflow-automation'] },
  ],
  seo: {
    title: 'Case Study: Shubh Global Trade Website & Admin Panel',
    description:
      'How NivoCraft built a fast product website and a custom admin panel for an RO plant and water softener supplier, with enquiry tracking and SEO settings.',
  },
};
