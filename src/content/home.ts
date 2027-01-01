import { FOUNDER_EMAIL } from '@/config/business';
import { ROUTES } from '@/config/routes';
import { type HomePageContent } from '@/types/pages/home';

import { DISCOVERY_CTA, DISCOVERY_NOTE } from './cta';
import { FOUNDER } from './founder';

const IMAGES = '/images/case-studies/shubh-global-trade';

/**
 * Home page copy. Lead with the work and what it does for the business. Verified facts only:
 * NivoCraft was founded in 2026, and its one published client project is Shubh Global Trade.
 */
export const HOME: HomePageContent = {
  seo: {
    title: 'AI Automation & Websites for Service Businesses',
    description:
      'NivoCraft builds fast custom websites and AI automation for everyday business tasks, as separate services for U.S. service businesses. AI consulting too.',
    openGraph: {
      title: 'NivoCraft | Websites, AI Automation & AI Consulting',
      description:
        'Websites that help customers choose you. AI automation that handles routine work. Straight advice on where AI fits.',
    },
  },
  hero: {
    headline: 'Websites and AI automation for service businesses',
    description:
      'Get a fast website that helps people choose and contact you. Or automate routine work like booking, reminders, data entry and reports. Hire us for one or both.',
    primaryCta: DISCOVERY_CTA,
    secondaryLink: { label: 'See our work', href: '#work' },
    facts: ['Free 20-minute video call', 'Founder-led by Dhvanil Patel'],
    email: FOUNDER_EMAIL,
    screenshot: {
      src: `${IMAGES}/admin-dashboard-enquiries.webp`,
      alt: 'Admin dashboard with new and monthly inquiry counts, a list of pending inquiries with call and WhatsApp buttons, and a 30-day chart',
      width: 1440,
      height: 900,
      caption: 'Admin panel we built for a client. Sample data.',
      // Phones show the pending inquiry list at a readable size.
      crop: { x: 284, y: 250, width: 436, height: 350 },
    },
  },
  services: {
    headline: 'Choose the help you need',
    description: 'Each service stands on its own. Hire one, or any mix of them.',
    startLabel: 'Start here if',
    receiveLabel: 'You receive',
    artifactLabel: 'Example',
    items: [
      {
        slug: 'ai-automation',
        name: 'AI Automation',
        startIf: 'replies, reminders or data entry take too much of your team’s day.',
        receive: [
          'Replies, booking and reminders in wording you approve',
          'Follow-up and CRM updates',
          'A handoff to your staff for anything that needs judgment',
        ],
        linkLabel: 'AI automation services',
        artifact: {
          type: 'message',
          time: '9:47 PM',
          text: 'Do you have any openings this Saturday?',
        },
      },
      {
        slug: 'website-development',
        name: 'Website Development',
        startIf: 'your website is dated, slow or hard to find.',
        receive: [
          'A new site or redesign that makes it easy to call, book or ask for a quote',
          'Landing pages, admin panels, and speed or SEO fixes',
          'Care after launch, if you want it',
        ],
        linkLabel: 'Website development services',
        artifact: { type: 'address', url: 'yourbusiness.example', action: 'Request a quote' },
      },
      {
        slug: 'ai-consulting',
        name: 'AI Consulting',
        startIf: 'you’re not sure which AI tools are worth paying for.',
        receive: [
          'A written review of where AI fits',
          'Tools and costs compared',
          'What to try first and what to skip',
        ],
        linkLabel: 'AI consulting services',
        artifact: {
          type: 'document',
          title: 'Opportunity review',
          lines: ['Try first: after-hours replies', 'Skip for now: AI phone agent'],
        },
      },
    ],
  },
  demo: {
    headline: 'What happens to a message sent after closing',
    description:
      'A fictional med spa and patient. Available channels depend on your accounts and software.',
    disclosure: 'Example with sample data',
    stepsLabel: 'Steps in the example',
    steps: [
      {
        time: '9:47 PM',
        title: 'New inquiry arrives',
        description: 'A patient asks about Saturday through your website chat.',
        sample: 'Maya: “Do you have any openings this Saturday?”',
      },
      {
        time: '9:47 PM',
        title: 'Automatic reply goes out',
        description: 'The reply uses wording your clinic has approved.',
        sample: 'Reply: “Thanks, Maya. I can check Saturday for a consultation.”',
      },
      {
        time: '9:48 PM',
        title: 'Open times are offered',
        description: 'The system reads your calendar and offers times that are free.',
        sample: 'Saturday: 10:00 AM or 2:00 PM',
      },
      {
        time: '9:49 PM',
        title: 'Booked or handed over',
        description:
          'A chosen time is booked, while clinical or unusual questions go to your staff.',
        sample: 'Booked: Saturday, 10:00 AM, consultation',
      },
      {
        time: 'Fri 9:00 AM',
        title: 'Reminder sent',
        description: 'The patient can confirm or ask to reschedule.',
        sample: '“See you tomorrow at 10:00. Reply C to confirm or R to reschedule.”',
      },
    ],
  },
  project: {
    label: 'Client project',
    headline: 'A client website and admin panel',
    description:
      'Shubh Global Trade is an India-based supplier of RO plants and water softeners. We built its public website and a custom admin panel where the owner handles quote requests and updates the site.',
    facts: [
      { term: 'Client', value: 'Shubh Global Trade' },
      { term: 'Industry', value: 'Water treatment: RO plants and water softeners' },
      { term: 'Built', value: 'Public website and custom admin panel' },
    ],
    screenshots: [
      {
        heading: 'What the customer sends',
        src: `${IMAGES}/website-quote-request-form.webp`,
        alt: 'Request a quote form asking what you need, size, location, name and phone',
        width: 1440,
        height: 900,
        caption: 'The quote form, with help for choosing the right size.',
        crop: { x: 56, y: 190, width: 744, height: 660 },
      },
      {
        heading: 'What the owner sees',
        src: `${IMAGES}/admin-enquiry-details.webp`,
        alt: 'One inquiry opened in the admin panel, with call, WhatsApp and email buttons, the product and capacity asked for, and its status',
        width: 1440,
        height: 900,
        caption:
          'Inquiries sit in one list with a status and follow-up date. Shown with sample data.',
        crop: { x: 944, y: 0, width: 496, height: 638 },
      },
    ],
    link: { label: 'Read the case study', href: ROUTES.caseStudy('shubh-global-trade') },
  },
  medSpa: {
    headline: 'Help for a busy med spa front desk',
    description:
      'Messages arrive while your team is with patients or after you close. We set up replies, booking and follow-up for the routine ones, and your staff keep the rest.',
    situations: [
      {
        situation: 'Someone asks for a Saturday time at 9:47 PM.',
        answer: 'They get an approved reply with open consultation times.',
      },
      {
        situation: 'A lead asks about price and goes quiet.',
        answer: 'A short follow-up goes out, and stops if they book or opt out.',
      },
      {
        situation: 'A patient asks whether swelling is normal.',
        answer: 'The question goes to your licensed staff, and the AI does not answer it.',
      },
    ],
    link: { label: 'See med spa solutions', href: ROUTES.industry('med-spas') },
  },
  founder: {
    headline: 'We start with the problem',
    // First-person note, pending the founder's approval.
    letter: [
      'I’m Dhvanil Patel. I started NivoCraft in 2026 to build websites and AI automation, and to give practical AI advice, for U.S. service businesses.',
      'You work with me from the first call to handover. I ask how your business runs before I suggest any software. Then I explain each decision in plain English and put the scope and costs in writing.',
      'If something isn’t worth the money, I’ll tell you before you pay for it. Clinical and sensitive questions stay with your team, not with software.',
    ],
    founder: FOUNDER,
  },
  process: {
    headline: 'From first call to handover',
    receiveLabel: 'You receive',
    steps: [
      {
        title: 'Discovery call',
        description: 'You tell us what’s slowing you down in 20 minutes.',
        receive: 'A straight answer on whether we can help.',
      },
      {
        title: 'Written scope',
        description: 'We set out the work before it starts.',
        receive: 'A document with deliverables, connections, timeline and costs.',
      },
      {
        title: 'Build and review',
        description: 'We build in small steps and test with made-up customers.',
        receive: 'Working pieces you can review before launch.',
      },
      {
        title: 'Launch and handover',
        description: 'We launch after your approval.',
        receive: 'Your logins, a short guide and the support we agreed on.',
      },
    ],
  },
  faq: {
    headline: [{ text: 'Common questions' }],
    ctaPrompt: 'Have a question about your own setup?',
    ctaLabel: DISCOVERY_CTA.label,
    items: [
      {
        question: 'What kinds of businesses do you work with?',
        answer:
          'U.S. service businesses. Med spas are our featured industry. We also talk with other businesses that depend on inquiries and appointments, such as clinics and local professional firms.',
      },
      {
        question: 'Which service should I start with?',
        answer:
          'Start with what bothers you most. If your website is dated, slow or hard to find, start with the website. If replies, reminders, data entry or reports take too much time, start with AI automation. You don’t need one to get the other. If you’re unsure where AI fits, start with consulting.',
      },
      {
        question: 'How much does a project cost?',
        answer:
          'It depends on the number of pages or workflows and what needs to connect. After the discovery call you get a written proposal that separates one-time, monthly and third-party costs, so you can decide with the full picture.',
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
    headline: [{ text: 'Tell us what you want to fix' }],
    description:
      'Bring your website, a task your team repeats or an AI quote you’re unsure about to a 20-minute call.',
    cta: DISCOVERY_CTA,
    reassurance: DISCOVERY_NOTE,
  },
};
