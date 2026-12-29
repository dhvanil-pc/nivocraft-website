import { ROUTES } from '@/config/routes';
import { type SeoMeta } from '@/types/content';

/**
 * Home page copy. Verified facts only: NivoCraft was founded in 2026, is run by one person and has
 * no published client results yet, so trust comes from process, scope and inspectable work.
 */
export const HOME = {
  seo: {
    title: 'AI Automation, Websites & AI Consulting for Service Businesses',
    description:
      'NivoCraft builds AI automation and fast websites, and gives practical AI advice, for U.S. service businesses such as med spas and HVAC companies.',
    openGraph: {
      title: 'NivoCraft | AI Automation, Websites & AI Consulting',
      description:
        'Automations that answer, book and follow up. Websites that bring in calls. Straight advice on where AI fits.',
    },
  } satisfies SeoMeta,

  hero: {
    label: 'For U.S. service businesses',
    title: 'Automations and websites that answer, book and follow up for you.',
    lede: 'NivoCraft is a founder-led studio. We build the website your customers find, the automations that reply and book when your team is busy, and we give straight advice on where AI is worth paying for.',
    audience: 'Working with med spas and HVAC companies first.',
  },

  heroWorkflow: {
    title: 'A missed call at an HVAC company',
    steps: [
      {
        time: '6:42 PM',
        title: 'Call goes unanswered',
        detail: 'The office is closed and the on-call tech is on a job.',
      },
      {
        time: '6:43 PM',
        title: 'Text goes out automatically',
        detail: 'The caller gets a text with a link to describe the problem.',
      },
      {
        time: '6:47 PM',
        title: 'Details collected',
        detail: 'Address, system type and how urgent it is, saved to the CRM.',
      },
      {
        time: '6:48 PM',
        title: 'Right person alerted',
        detail: 'Urgent jobs go to the on-call tech. The rest wait for the morning list.',
      },
    ],
    note: 'An illustration of the kind of workflow we build, not a client record.',
  },

  services: {
    label: 'Services',
    title: 'Three ways we help',
    intro:
      'Most clients start with one. They connect: advice tells you what to build, the website brings people in, and automation looks after them once they arrive.',
    items: [
      {
        id: 'ai-automation',
        title: 'AI Automation',
        text: 'Systems that reply to new inquiries in minutes, offer open times, send reminders, follow up with quiet leads and keep your CRM current. Your team steps in where judgment is needed.',
        points: [
          'Missed-call text back',
          'Booking and reminders',
          'Lead follow-up',
          'CRM and workflow automation',
        ],
        link: { label: 'AI automation services', href: ROUTES.service('ai-automation') },
      },
      {
        id: 'website-development',
        title: 'Website Development',
        text: 'Fast, custom websites that explain what you do in plain words and make it easy to call, book or ask for a quote. Built to be found on Google and simple to update.',
        points: [
          'New websites and redesigns',
          'Landing pages',
          'Speed and SEO fixes',
          'Care after launch',
        ],
        link: {
          label: 'Website development services',
          href: ROUTES.service('website-development'),
        },
      },
      {
        id: 'ai-consulting',
        title: 'AI Consulting',
        text: 'Independent advice before you spend: where AI can save time in your business, which tools are worth it, what to leave alone and what to try first. You get it in writing.',
        points: [
          'AI opportunity review',
          'Roadmap and tool selection',
          'Second opinion on a quote',
          'Team working session',
        ],
        link: { label: 'AI consulting services', href: ROUTES.service('ai-consulting') },
      },
    ],
  },

  problems: {
    label: 'Problems we solve',
    title: 'Where small service businesses lose time and customers',
    intro: 'If two or three of these sound like last week, a 20-minute call is worth it.',
    items: [
      {
        problem: 'Calls and messages after hours',
        detail: 'People reach out at night and on weekends, and book whoever answers first.',
        fix: 'An automatic reply in minutes that collects the details and offers a time or a callback.',
      },
      {
        problem: 'Leads nobody followed up with',
        detail: 'A quote request or consultation inquiry gets one reply, then goes quiet.',
        fix: 'A follow-up sequence that stops as soon as the person books or opts out.',
      },
      {
        problem: 'A website that undersells good work',
        detail: 'It looks dated, loads slowly on a phone and hides the phone number.',
        fix: 'A clear, fast site where every page points to one next step.',
      },
      {
        problem: 'The same details typed into three tools',
        detail: 'Forms, calendar, CRM and spreadsheets that don’t talk to each other.',
        fix: 'Workflows that move the information once, correctly, and tell the right person.',
      },
      {
        problem: 'Not sure which AI tools are worth it',
        detail: 'Every software vendor now sells AI, and the quotes are hard to compare.',
        fix: 'A written review of where AI fits your business, with tools and costs compared.',
      },
    ],
  },

  industries: {
    label: 'Industries',
    title: 'Built around how your industry works',
    intro:
      'We start with two industries so the examples, wording and integrations fit. Other service businesses are welcome on a call.',
    items: [
      {
        title: 'Med spas and aesthetic clinics',
        href: ROUTES.industry('med-spas'),
        text: 'After-hours inquiries, consultation booking, reminders, rebooking and a website that builds trust. Clinical questions always go to your staff.',
      },
      {
        title: 'HVAC companies',
        href: ROUTES.industry('hvac'),
        text: 'Missed calls while techs are on jobs, estimate follow-up, maintenance plan reminders and a website with clear service areas.',
      },
    ],
  },

  work: {
    label: 'Work you can inspect',
    title: 'Projects, labeled honestly',
    intro:
      'NivoCraft started in 2026, so we don’t have client results to quote yet. Instead, every project says plainly what it is, and you can open each one.',
  },

  process: {
    label: 'How a project runs',
    title: 'From first call to handover',
    steps: [
      {
        title: 'Discovery call',
        meta: '20 min',
        text: 'You tell us what’s slowing you down. We ask about your tools and tell you honestly whether we can help.',
      },
      {
        title: 'Written scope',
        meta: 'Before any work',
        text: 'What we’ll build, what it connects to, the timeline and every cost, including third-party tools, in one document.',
      },
      {
        title: 'Build and test',
        meta: 'With your review',
        text: 'We build in small steps, show you working pieces and test with made-up customers before anything goes live.',
      },
      {
        title: 'Launch and handover',
        meta: 'You own it',
        text: 'Accounts in your name, a short guide for your team and the support we agreed on.',
      },
    ],
  },

  tools: {
    label: 'Tools',
    title: 'Built on tools you can keep',
    intro:
      'We prefer widely used software, so you’re never stuck with something only we understand.',
    groups: [
      {
        title: 'Automation',
        tools: ['n8n', 'Webhooks and APIs', 'Large language models such as Google Gemini'],
      },
      {
        title: 'Channels',
        tools: ['SMS', 'Email', 'Website chat and forms', 'Instagram and WhatsApp where supported'],
      },
      {
        title: 'Business software',
        tools: ['Google Calendar', 'Airtable', 'Your existing CRM or booking system'],
      },
      { title: 'Websites', tools: ['Next.js', 'React', 'TypeScript'] },
    ],
    note: 'Tool names are listed to show what we build with. They don’t imply a partnership or endorsement. We confirm what your own software can connect to before quoting.',
  },

  founder: {
    label: 'Who you work with',
    title: 'You talk to the person doing the work',
    paragraphs: [
      'I’m Dhvanil, and I started NivoCraft in 2026. When you book a call, you speak with me. When you have a question halfway through a project, you ask me.',
      'I’d rather show you what I’ve built than make claims about it. So you’ll get a written scope before any work, plain explanations while I build, and everything handed over in your name at the end.',
    ],
  },

  faq: {
    label: 'Questions',
    title: 'Common questions',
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
        question: 'Can you show results from past clients?',
        answer:
          'Not yet. NivoCraft was founded in 2026. Our case studies are a labeled demonstration and our own website, and we’ll add client projects only with real, measured results and the client’s permission.',
      },
    ],
  },

  cta: {
    title: 'Tell us what’s slowing you down',
    text: 'In 20 minutes we’ll look at your inquiries, website or workflow together, and you’ll leave with a clear next step, whether or not you work with us.',
  },
};
