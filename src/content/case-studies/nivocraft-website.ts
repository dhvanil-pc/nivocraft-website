import { type CaseStudy } from '@/types/content';

/**
 * Our own website. Outcomes are Lighthouse lab scores from a production build; measure again and
 * update the date after any significant change.
 */
export const NIVOCRAFT_WEBSITE: CaseStudy = {
  slug: 'nivocraft-website',
  status: 'draft',
  title: 'NivoCraft: From One Landing Page to a Full Agency Website',
  industry: 'Web and automation agency',
  category: 'website-development',
  label: 'Our own website',
  disclosure:
    'This is our own site, not a client project. We include it because you can click through it and judge the work yourself.',
  summary:
    'How we turned a single med spa landing page into a full agency website for three services and two industries, then redesigned it.',
  featured: {
    image: {
      src: '/images/case-studies/nivocraft-home-desktop.webp',
      alt: 'NivoCraft home page on a desktop screen',
      width: 1440,
      height: 900,
    },
  },
  overview: [
    'NivoCraft started with one page about AI receptionists for med spas. It did that job well, but it left out half of what we do and spoke to one kind of business.',
    'We needed a site that explains each service (two at first, three after the redesign), speaks to two industries in their own terms and leaves room to grow, while keeping the original page’s speed.',
  ],
  challenges: [
    {
      title: 'One page doing three jobs',
      detail: 'One page was trying to be a home page, a service page and an industry page.',
      solvedBy: 0,
    },
    {
      title: 'No reason to stay',
      detail: 'A visitor who needed a website had no reason to stay.',
    },
    {
      title: 'More pages, more clutter',
      detail: 'Adding pages usually makes a site slower and harder to navigate.',
      solvedBy: 1,
    },
    {
      title: 'Trust without results',
      detail:
        'With no client results to publish yet, trust had to come from honesty and visible work.',
      solvedBy: 2,
    },
  ],
  solution: [
    {
      title: 'A page for each question',
      description:
        'A page for each service and industry, and a home page that sends people to the right one.',
    },
    {
      title: 'A menu that explains itself',
      description: 'Every service is one click away and works by mouse, touch and keyboard.',
    },
    {
      title: 'Examples instead of claims',
      description:
        'Pictures of real workflows, each labeled as an example, replace stock photos and big promises.',
    },
    {
      title: 'Two ways to get in touch',
      description:
        'A call you can book in a pop-up calendar, or a short form for people who prefer to write.',
    },
  ],
  implementation: [
    {
      title: 'Move, don’t rewrite',
      description:
        'The original med spa page kept its content and design and moved to its own address.',
    },
    {
      title: 'One source for each list',
      description:
        'Services and industries are defined once. The menu, footer, pages and sitemap all read from there.',
    },
    {
      title: 'Drawn, not downloaded',
      description:
        'Most illustrations are built in code, so they stay sharp on any screen and add very little weight.',
    },
    {
      title: 'Tested before release',
      description:
        'Automated browser tests cover navigation, forms, booking links, accessibility basics and layouts from 320 to 1920 pixels.',
    },
  ],
  tools: ['Next.js', 'React', 'TypeScript', 'CSS Modules', 'Playwright', 'Lighthouse', 'Cal.com'],
  screenshots: [
    {
      src: '/images/case-studies/nivocraft-services-desktop.webp',
      alt: 'AI and automation service page with a side list of seven services and an example conversation',
      width: 1440,
      height: 900,
      caption:
        'The first agency version (December 28, 2026), before the December 30 redesign. Service pages kept all seven offerings in one place.',
    },
    {
      src: '/images/case-studies/nivocraft-hvac-desktop.webp',
      alt: 'HVAC industry page with an illustrated house at night and an example service request',
      width: 1440,
      height: 900,
      caption:
        'The first agency version (December 28, 2026), before the December 30 redesign. The HVAC page had its own examples and rules for urgent calls.',
    },
  ],
  previews: [],
  outcomes: [
    { value: '98–100', label: 'Performance on phones' },
    { value: '100', label: 'Performance on desktop' },
    { value: '100', label: 'Accessibility checks' },
    { value: '100', label: 'Search basics' },
  ],
  outcomesNote:
    'Google Lighthouse scores out of 100 for the 12 main pages of the first agency version, measured on a local production build on December 28, 2026, before the December 30 redesign. The redesigned pages have not been measured yet. These are lab results, not live-site results, and they say nothing about sales or rankings.',
  relatedServices: [
    {
      service: 'website-development',
      offeringIds: ['business-websites', 'website-redesign', 'speed-optimization'],
    },
  ],
  seo: {
    title: 'NivoCraft Website: Redesign Case Study',
    description:
      'How we rebuilt our own website from one landing page into a full agency site: structure, navigation, design choices, testing and lab scores.',
  },
};
