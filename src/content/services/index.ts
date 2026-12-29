import { SERVICE_SLUGS, type ServiceSlug } from '@/config/routes';
import { type ServiceEntry } from '@/types/content';

/**
 * The service catalog: the one list behind the menu, footer, hub pages and sitemap. Each offering
 * is a section of its parent page (its id is the anchor), so no thin single-service pages exist.
 */
const SERVICES: Record<ServiceSlug, ServiceEntry> = {
  'ai-automation': {
    slug: 'ai-automation',
    name: 'AI & Automation',
    summary:
      'Systems that reply to new inquiries, book appointments, follow up and keep your records current.',
    icon: 'Workflow',
    status: 'published',
    offerings: [
      {
        id: 'ai-receptionist',
        name: 'AI Receptionist',
        icon: 'Headset',
        summary: 'Replies to new inquiries, day or night',
      },
      {
        id: 'ai-chatbots',
        name: 'AI Chatbots',
        icon: 'MessageCircle',
        summary: 'Answers questions on your website',
      },
      {
        id: 'appointment-automation',
        name: 'Appointment Automation',
        icon: 'CalendarCheck',
        summary: 'Booking, reminders and rescheduling',
      },
      {
        id: 'lead-follow-up',
        name: 'Lead Follow-up Automation',
        icon: 'RotateCcw',
        summary: 'Checks back with leads who go quiet',
      },
      {
        id: 'crm-automation',
        name: 'CRM Automation',
        icon: 'Contact',
        summary: 'Keeps customer records up to date',
      },
      {
        id: 'workflow-automation',
        name: 'Workflow Automation',
        icon: 'Workflow',
        summary: 'Moves information between your tools',
      },
      {
        id: 'customer-reactivation',
        name: 'Customer Reactivation',
        icon: 'UserRoundCheck',
        summary: 'Invites past customers back',
      },
    ],
  },
  'website-development': {
    slug: 'website-development',
    name: 'Website Development',
    summary:
      'Fast, clear websites that explain what you do and make it easy to call, book or ask for a quote.',
    icon: 'AppWindow',
    status: 'published',
    offerings: [
      {
        id: 'business-websites',
        name: 'Business Websites',
        icon: 'AppWindow',
        summary: 'A complete site, planned and built for you',
      },
      {
        id: 'website-redesign',
        name: 'Website Redesign',
        icon: 'RefreshCw',
        summary: 'Replace a dated site, keep your search value',
      },
      {
        id: 'landing-pages',
        name: 'Landing Pages',
        icon: 'MousePointerClick',
        summary: 'One page for one campaign or offer',
      },
      {
        id: 'custom-web-applications',
        name: 'Custom Web Applications',
        icon: 'LayoutDashboard',
        summary: 'Portals, dashboards and admin panels',
      },
      {
        id: 'website-maintenance',
        name: 'Website Maintenance',
        icon: 'Wrench',
        summary: 'Updates, checks and small changes',
      },
      {
        id: 'speed-optimization',
        name: 'Website Speed Optimization',
        icon: 'Gauge',
        summary: 'Find and fix what slows your pages',
      },
      {
        id: 'website-audit',
        name: 'Website Audit',
        icon: 'SearchCheck',
        summary: 'A clear list of what to fix first',
      },
    ],
  },
  'ai-consulting': {
    slug: 'ai-consulting',
    name: 'AI Consulting',
    summary:
      'Independent advice on where AI fits in your business, what to try first and what to leave alone.',
    icon: 'ClipboardList',
    status: 'published',
    offerings: [
      {
        id: 'opportunity-review',
        name: 'AI Opportunity Review',
        icon: 'SearchCheck',
        summary: 'Where AI can help, ranked by value',
      },
      {
        id: 'roadmap',
        name: 'Roadmap & Tool Selection',
        icon: 'ListChecks',
        summary: 'A written plan and a tool shortlist',
      },
      {
        id: 'second-opinion',
        name: 'Second Opinion',
        icon: 'ClipboardCheck',
        summary: 'A plain review of a quote or tool',
      },
      {
        id: 'team-session',
        name: 'Team Working Session',
        icon: 'Users',
        summary: 'Practical AI habits for your staff',
      },
    ],
  },
};

export function getPublishedServices(): readonly ServiceEntry[] {
  return SERVICE_SLUGS.map((slug) => SERVICES[slug]).filter(({ status }) => status === 'published');
}

export function getService(slug: ServiceSlug): ServiceEntry {
  return SERVICES[slug];
}

/** Offerings by id, in the order asked for. Unknown ids fail the build instead of vanishing. */
export function getOfferings(slug: ServiceSlug, ids: readonly string[]) {
  return ids.map((id) => {
    const offering = SERVICES[slug].offerings.find((item) => item.id === id);
    if (!offering) throw new Error(`Unknown offering "${id}" in service "${slug}"`);
    return offering;
  });
}
