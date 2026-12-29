import { ROUTES } from '@/config/routes';
import { type FaqItem, type SeoMeta } from '@/types/content';

/**
 * Copy for the services hub and the three service pages. Offering ids are anchors that the menus
 * of the original Med Spas header link to, so keep them stable.
 */

/* ------------------------------------------------------------------ */
/* Services hub                                                        */
/* ------------------------------------------------------------------ */

export const SERVICES_HUB = {
  seo: {
    title: 'AI Automation, Website Development & AI Consulting Services',
    description:
      'Compare NivoCraft’s three services for U.S. service businesses: AI automation, website development and AI consulting. See what each includes and where to start.',
  } satisfies SeoMeta,
  intro: {
    label: 'Services',
    title: 'Three services, one goal: fewer missed customers and less busywork',
    lede: 'Pick the one that matches your problem today. If you’re not sure, the discovery call is where we work it out together.',
  },
  list: [
    {
      title: 'AI Automation',
      href: ROUTES.service('ai-automation'),
      text: 'We build systems that reply to inquiries, book appointments, follow up with leads and keep records up to date.',
      meta: 'You get working workflows',
    },
    {
      title: 'Website Development',
      href: ROUTES.service('website-development'),
      text: 'We plan, write, design and build fast websites that turn visits into calls, bookings and quote requests.',
      meta: 'You get a live website',
    },
    {
      title: 'AI Consulting',
      href: ROUTES.service('ai-consulting'),
      text: 'We review how your business runs and tell you where AI is worth it, which tools to use and what to do first.',
      meta: 'You get a written plan',
    },
  ],
  compare: {
    label: 'Side by side',
    title: 'Which one fits your situation',
    caption: 'Comparison of NivoCraft services',
    columns: [
      { label: 'AI Automation', href: ROUTES.service('ai-automation') },
      { label: 'Website Development', href: ROUTES.service('website-development') },
      { label: 'AI Consulting', href: ROUTES.service('ai-consulting') },
    ],
    rows: [
      {
        label: 'Start here if',
        cells: [
          'Inquiries come in but replies, bookings or follow-ups slip',
          'People can’t find you, or what they find doesn’t convince them',
          'You know AI could help but not where, or you’re comparing quotes',
        ],
      },
      {
        label: 'What you get',
        cells: [
          'Tested workflows connected to your channels, calendar and CRM',
          'A fast, mobile-friendly website you own, with on-page SEO in place',
          'A written review, ranked opportunities, a tool shortlist and a first step',
        ],
      },
      {
        label: 'Your time needed',
        cells: [
          'A mapping session, message approvals and a launch check',
          'Content input, two review rounds and a launch check',
          'An interview, access to how things work today and a review meeting',
        ],
      },
      {
        label: 'After it’s done',
        cells: [
          'Optional monitoring and improvements',
          'Optional updates and care',
          'Build it with us, with someone else or on your own',
        ],
      },
    ],
  },
  together: {
    label: 'How they connect',
    title: 'Most projects use more than one',
    rows: [
      {
        title: 'Advice first, then a build',
        text: 'A consulting review often ends with one clear automation worth building. You can hire us for it, or take the plan elsewhere.',
      },
      {
        title: 'A website that hands off cleanly',
        text: 'When we build the site and the automation together, the contact form, booking link and CRM are planned as one system instead of three.',
      },
      {
        title: 'One person accountable',
        text: 'Whatever the mix, you deal with the founder from the first call to handover.',
      },
    ],
  },
  faq: [
    {
      question: 'Can I hire you for just one service?',
      answer:
        'Yes. Each service stands on its own. Many clients start with one small project and add to it once they’ve seen how we work.',
    },
    {
      question: 'What’s the difference between AI consulting and AI automation?',
      answer:
        'Consulting is advice and planning: you get a written review of where AI fits and what to do first. Automation is the build: we set up working systems connected to your tools. You can buy consulting without ever hiring us to build.',
    },
    {
      question: 'Do you work with businesses outside med spas and HVAC?',
      answer:
        'Often, yes, if you’re a U.S. service business that depends on calls, inquiries or appointments. Tell us about your business on the discovery call and we’ll say honestly whether we’re a good fit.',
    },
  ] satisfies FaqItem[],
  cta: {
    title: 'Not sure where to start?',
    text: 'Book 20 minutes. Tell us what’s getting in the way, and we’ll suggest the smallest useful first step.',
  },
};

/* ------------------------------------------------------------------ */
/* AI Automation                                                       */
/* ------------------------------------------------------------------ */

export const AI_AUTOMATION_PAGE = {
  seo: {
    title: 'AI Automation Services for Small Businesses',
    description:
      'AI automation for U.S. service businesses: missed-call text back, AI receptionists, booking, lead follow-up and CRM workflows, built around your tools and approved by you.',
    openGraph: {
      title: 'AI Automation Services for Small Businesses | NivoCraft',
      description:
        'Reply to every inquiry, book appointments and follow up without adding to your team’s day.',
    },
  } satisfies SeoMeta,
  serviceName: 'AI automation services',
  serviceType: 'AI automation and business process automation',
  intro: {
    label: 'AI Automation',
    title: 'AI automation services for small businesses',
    lede: 'We build systems that answer new inquiries in minutes, offer open times, remind people of appointments, follow up with leads who go quiet and keep your records current. Your team handles the conversations that need a person.',
  },
  workflow: {
    title: 'A consultation inquiry after closing',
    steps: [
      {
        time: '9:47 PM',
        title: 'Message arrives',
        detail: 'A website chat asks about Saturday availability.',
      },
      {
        time: '9:47 PM',
        title: 'Reply with real times',
        detail: 'Approved answer plus two open slots from the calendar.',
      },
      {
        time: '9:49 PM',
        title: 'Booked',
        detail: 'The person picks 10 AM. The calendar and CRM update.',
      },
      {
        time: 'Fri 9 AM',
        title: 'Reminder sent',
        detail: 'They can confirm or reschedule by text.',
      },
    ],
    note: 'An illustration based on our Lumen Aesthetics demonstration, which uses a fictional clinic and fictional patients.',
  },
  offerings: {
    label: 'What we automate',
    title: 'The jobs we take off your team’s plate',
    intro:
      'Each one can be built on its own. Most businesses start with the one that loses them the most customers.',
    items: [
      {
        id: 'ai-receptionist',
        title: 'AI receptionist',
        text: 'Replies to texts, website chat and supported direct messages from information you approve, collects the details you need, then books or hands over. It works by text, not voice, and never guesses at answers it wasn’t given.',
        meta: 'Missed-call text back · SMS · website chat · supported DMs',
      },
      {
        id: 'ai-chatbots',
        title: 'Website chat assistant',
        text: 'Answers common questions on your site, such as services, hours, prices you’ve published and service areas, and moves serious visitors to a booking or a callback.',
      },
      {
        id: 'appointment-automation',
        title: 'Booking and reminders',
        text: 'Offers open times from your calendar, books, confirms and reminds, and lets people reschedule without calling. Missed visits get an offer of new times.',
      },
      {
        id: 'lead-follow-up',
        title: 'Lead follow-up',
        text: 'Checks back with people who asked for a quote or consultation and went quiet. It stops as soon as they reply, book or opt out.',
      },
      {
        id: 'crm-automation',
        title: 'CRM automation',
        text: 'Creates and updates contact records, tags where each lead came from and gives your team a short summary instead of a long thread.',
      },
      {
        id: 'workflow-automation',
        title: 'Workflow automation',
        text: 'Moves information between your forms, calendar, spreadsheets and CRM, notifies the right person and prepares simple reports. If your team does it the same way every time, it’s worth a look.',
      },
      {
        id: 'customer-reactivation',
        title: 'Customer reactivation',
        text: 'Invites past customers back when a service is due, such as a follow-up treatment or a seasonal tune-up, using your own customer list and opt-in rules.',
      },
    ],
  },
  deliverables: {
    label: 'What you get',
    title: 'Every automation project includes',
    items: [
      'A written workflow map before anything is built',
      'Messages and rules you approve before launch',
      'Testing with made-up customers, including the awkward cases',
      'A clear handover path to your staff for anything sensitive',
      'Accounts and subscriptions in your name where possible',
      'A short guide for your team and the support we agreed on',
    ],
  },
  limits: {
    label: 'Where automation is not the answer',
    title: 'What we won’t automate',
    items: [
      {
        problem: 'Judgment calls',
        detail:
          'Clinical questions, pricing exceptions, complaints and anything a licensed person must decide.',
        fix: 'The system hands these to your team with a summary and never answers them itself.',
      },
      {
        problem: 'Messy processes',
        detail: 'If the steps change every time, automating them only makes the mess faster.',
        fix: 'We’ll suggest fixing the process first, sometimes with no new software at all.',
      },
      {
        problem: 'Channels that don’t allow it',
        detail: 'Some platforms and plans limit automated messages.',
        fix: 'We check your accounts before quoting and tell you in writing what will connect.',
      },
    ],
  },
  faq: [
    {
      question: 'What is AI automation for a small business?',
      answer:
        'It’s software that handles repeat tasks on its own: replying to inquiries, booking appointments, sending reminders, following up and updating records. The AI part understands what people write, so replies fit the question instead of following a rigid script.',
    },
    {
      question: 'Will it work with my CRM and booking software?',
      answer:
        'Often, yes. We check what your software allows before we quote and confirm in writing what will connect. If something can’t connect, you’ll know before you pay for it.',
    },
    {
      question: 'Will it replace my front desk or office staff?',
      answer:
        'No. It takes routine replies, bookings and follow-ups off their plate so they can focus on customers in front of them. Your team can step into any conversation.',
    },
    {
      question: 'What happens when someone asks something the system can’t answer?',
      answer:
        'It tells the person a team member will follow up and sends your staff a short summary. Anything clinical, legal or sensitive always goes to a person.',
    },
    {
      question: 'What does it cost?',
      answer:
        'The number of workflows and tools sets the price. You get a written proposal that separates one-time setup, monthly support and third-party costs such as messaging and AI usage.',
    },
    {
      question: 'How long does it take to launch?',
      answer:
        'It depends on the workflows and integrations. After mapping them you get an estimated launch date in the written scope, before any work begins.',
    },
    {
      question: 'Do I need AI consulting first?',
      answer:
        'Not if you already know the problem, such as missed calls or slow follow-up. Consulting helps when you’re unsure where to start or you’re comparing several vendors.',
    },
  ] satisfies FaqItem[],
  cta: {
    title: 'Find out what’s worth automating',
    text: 'Bring one task your team repeats every day. In 20 minutes we’ll tell you whether it can be automated and roughly what it involves.',
  },
};

/* ------------------------------------------------------------------ */
/* Website Development                                                 */
/* ------------------------------------------------------------------ */

export const WEBSITE_PAGE = {
  seo: {
    title: 'Website Development Services for Small Businesses',
    description:
      'Custom website development for U.S. service businesses: fast, mobile-friendly sites, redesigns and landing pages built to bring in calls, bookings and quote requests.',
    openGraph: {
      title: 'Website Development for Small Businesses | NivoCraft',
      description:
        'Fast, clear websites that explain what you do and make it easy to get in touch.',
    },
  } satisfies SeoMeta,
  serviceName: 'Website development services',
  serviceType: 'Website design and development',
  intro: {
    label: 'Website Development',
    title: 'Website development for small service businesses',
    lede: 'We plan, write, design and build fast websites that explain what you do in plain words and make it easy to call, book or ask for a quote. You own the site, the domain and the code.',
  },
  included: {
    label: 'In every build',
    title: 'What every website includes',
    intro: 'These aren’t add-ons. A site without them costs you customers.',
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
  offerings: {
    label: 'What we build',
    title: 'Website services',
    items: [
      {
        id: 'business-websites',
        title: 'Business websites',
        text: 'A complete site for a service business: home, service pages, location or service-area pages, about and contact, planned around how people choose a provider like you.',
      },
      {
        id: 'website-redesign',
        title: 'Website redesign',
        text: 'Replace a dated or slow site without losing what already works. We map old pages to new ones and set up redirects so search rankings and links carry over.',
      },
      {
        id: 'landing-pages',
        title: 'Landing pages',
        text: 'One focused page for an ad campaign, offer or season, with a single next step and tracking that shows whether it pays off.',
      },
      {
        id: 'custom-web-applications',
        title: 'Custom web applications',
        text: 'Simple portals, intake forms, dashboards and admin tools when off-the-shelf software doesn’t fit the way you work.',
      },
      {
        id: 'website-maintenance',
        title: 'Website care',
        text: 'Content updates, security and dependency updates, uptime checks and small improvements, if you want us to look after it.',
      },
      {
        id: 'speed-optimization',
        title: 'Speed optimization',
        text: 'We measure what slows your pages, such as heavy images, scripts and fonts, fix it and show you the before and after numbers.',
      },
      {
        id: 'website-audit',
        title: 'Website audit',
        text: 'A plain-English list of what to fix first across speed, search, clarity and conversion, ranked by effort and impact.',
      },
    ],
  },
  process: {
    label: 'How a website project runs',
    title: 'Four steps, with your review at each one',
    steps: [
      {
        title: 'Discovery call',
        meta: '20 min',
        text: 'Your customers, your competitors and what the site must do.',
      },
      {
        title: 'Plan and write',
        meta: 'Sitemap and copy',
        text: 'Page list, search terms and draft copy for your review.',
      },
      {
        title: 'Design and build',
        meta: 'Two review rounds',
        text: 'You review working pages on a private link, on your own phone.',
      },
      {
        title: 'Launch and hand over',
        meta: 'Redirects and checks',
        text: 'Speed, forms and search setup checked; logins and a guide handed over.',
      },
    ],
  },
  stack: {
    label: 'Under the hood',
    title: 'Built with widely used tools',
    groups: [
      { title: 'Framework', tools: ['Next.js', 'React', 'TypeScript'] },
      { title: 'Connections', tools: ['n8n', 'Your calendar, CRM or booking tool'] },
      { title: 'Quality checks', tools: ['Lighthouse', 'Playwright', 'Accessibility review'] },
      { title: 'Ownership', tools: ['Code in your repository', 'Hosting in your account'] },
    ],
    note: 'You don’t need to know any of this. It matters because any competent developer can pick up the site later.',
  },
  faq: [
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
  ] satisfies FaqItem[],
  cta: {
    title: 'Let’s look at your current site together',
    text: 'Share your website on the call. We’ll point out what’s costing you inquiries and what a rebuild or a few fixes would involve.',
  },
};

/* ------------------------------------------------------------------ */
/* AI Consulting                                                       */
/* ------------------------------------------------------------------ */

export const AI_CONSULTING_PAGE = {
  seo: {
    title: 'AI Consulting for Small Businesses',
    description:
      'Practical AI consulting for U.S. service businesses: an AI opportunity review, a written roadmap, tool selection and honest advice on what to skip.',
    openGraph: {
      title: 'AI Consulting for Small Businesses | NivoCraft',
      description: 'Know where AI fits in your business before you spend on it.',
    },
  } satisfies SeoMeta,
  serviceName: 'AI consulting services',
  serviceType: 'AI consulting and AI strategy',
  intro: {
    label: 'AI Consulting',
    title: 'Know where AI fits in your business before you spend on it',
    lede: 'Independent, practical AI consulting for small service businesses. We look at how your business actually runs, then tell you in writing where AI can save time or win customers, which tools are worth it, and what to leave alone.',
  },
  questions: {
    title: 'Questions we help you answer',
    items: [
      'Where is my team losing the most time each week?',
      'Which tasks could AI handle safely, and which shouldn’t it touch?',
      'Is the AI feature my software vendor is selling worth the price?',
      'What should we try first, and how will we know it worked?',
      'What do we need in place for customer data and privacy?',
    ],
  },
  familiar: {
    label: 'Sound familiar?',
    title: 'Why owners ask for advice first',
    items: [
      {
        problem: '“Every vendor says their tool has AI now.”',
        detail: 'Quotes and demos are hard to compare, and nobody explains the running costs.',
        fix: 'We compare your options side by side, with costs and trade-offs in plain English.',
      },
      {
        problem: '“My staff use ChatGPT, but there’s no plan.”',
        detail: 'Some of it helps, some of it shouldn’t touch customer information.',
        fix: 'We write simple guidelines and show your team where AI is genuinely useful.',
      },
      {
        problem: '“I don’t want to pay for something we won’t use.”',
        detail: 'A failed software project costs money and your team’s patience.',
        fix: 'We start with one small, measurable step instead of a big rollout.',
      },
    ],
  },
  engagements: {
    label: 'Ways to work together',
    title: 'Pick the smallest engagement that answers your question',
    intro: 'Each one has a fixed scope agreed in writing before it starts.',
    items: [
      {
        id: 'opportunity-review',
        title: 'AI opportunity review',
        text: 'A working session about how your business runs today, followed by a short written review of where AI could help, ranked by value and effort. It also names what isn’t worth doing yet, and fixes that need no AI at all.',
        meta: 'Best first step · Written review',
      },
      {
        id: 'roadmap',
        title: 'Roadmap and tool selection',
        text: 'A deeper look that turns the top opportunities into a 90-day plan: which tools to use, rough running costs, what data each one needs and how to test one change before committing to more.',
        meta: 'For owners ready to act · 90-day plan',
      },
      {
        id: 'second-opinion',
        title: 'Second opinion',
        text: 'Already have a quote, a demo or a contract for an AI tool or chatbot? We review it and tell you what it will really do, what it will cost to run and what to ask the vendor.',
        meta: 'Quick review · Before you sign',
      },
      {
        id: 'team-session',
        title: 'Team working session',
        text: 'A practical session for your staff on using AI tools well in everyday work, with simple rules for customer information and when to ask a person.',
        meta: 'For your team · Practical, not theory',
      },
    ],
  },
  deliverable: {
    label: 'What you walk away with',
    title: 'A short document you can act on, not a slide deck',
    intro:
      'You keep the written review whether or not you hire us to build anything. It’s written so you could hand it to any developer or vendor.',
    outline: {
      title: 'AI opportunity review: example structure',
      sections: [
        {
          heading: 'How work flows today',
          text: 'Where inquiries, bookings and records go, and where they stall.',
        },
        {
          heading: 'Ranked opportunities',
          text: 'Three to five ideas, each with value, effort and risk.',
        },
        { heading: 'What to leave alone', text: 'Ideas that aren’t worth it yet, and why.' },
        {
          heading: 'Tools and running costs',
          text: 'A shortlist with trade-offs and rough monthly costs.',
        },
        {
          heading: 'Data and privacy notes',
          text: 'What each idea touches and what to check before using it.',
        },
        { heading: 'First step', text: 'One small change, how to test it and how to measure it.' },
      ],
      note: 'The structure we use for a review. Contents depend on your business.',
    },
  },
  process: {
    label: 'How it works',
    title: 'Four steps from question to plan',
    steps: [
      {
        title: 'Discovery call',
        meta: '20 min',
        text: 'We agree on the question you need answered and whether consulting is the right fit.',
      },
      {
        title: 'Working session',
        meta: 'Interview',
        text: 'We walk through how your business runs, the tools you use and where time goes.',
      },
      {
        title: 'Written review',
        meta: 'Delivered in writing',
        text: 'You get the document: findings, ranked ideas, tools, costs and a first step.',
      },
      {
        title: 'Review meeting',
        meta: 'Questions answered',
        text: 'We go through it together and you decide what, if anything, to do next.',
      },
    ],
  },
  compare: {
    label: 'Consulting or a build?',
    title: 'How consulting differs from our other services',
    caption: 'How AI consulting differs from AI automation and website development',
    columns: [
      { label: 'AI Consulting' },
      { label: 'AI Automation', href: ROUTES.service('ai-automation') },
      { label: 'Website Development', href: ROUTES.service('website-development') },
    ],
    rows: [
      {
        label: 'You get',
        cells: ['Advice and a written plan', 'Working automations', 'A live website'],
      },
      {
        label: 'Choose it when',
        cells: [
          'You’re unsure where AI fits or what to buy',
          'You know which task to automate',
          'Your website is costing you customers',
        ],
      },
      {
        label: 'Commitment',
        cells: [
          'Small, fixed scope; no obligation to build',
          'A build project, plus optional support',
          'A build project, plus optional care',
        ],
      },
    ],
  },
  fit: {
    label: 'Who it’s for',
    title: 'Is AI consulting right for you?',
    fit: [
      'You run a service business with a small team and no IT department',
      'You’re getting pitched AI tools and want a neutral opinion',
      'You want a plan you can carry out with us, another provider or in-house',
      'You’re willing to share how your business really runs today',
    ],
    notFit: [
      'You need an enterprise AI strategy or a large data science program',
      'You want legal, HIPAA or compliance sign-off (we flag issues; your advisers decide)',
      'You already know exactly what to build; go straight to AI automation',
    ],
  },
  data: {
    label: 'Your information',
    title: 'How we handle what you share',
    items: [
      'We ask for examples and descriptions first, not customer records.',
      'If we need access to a tool, we use the least access that answers the question.',
      'Anything you share stays private and is used only for your review.',
      'Our notes on data and privacy are practical guidance, not legal advice.',
    ],
  },
  faq: [
    {
      question: 'What does AI consulting include for a small business?',
      answer:
        'A structured look at how your business runs, then written advice on where AI can save time or win customers, which tools fit, what they’ll cost to run, what to avoid and what to try first.',
    },
    {
      question: 'How is this different from your AI automation service?',
      answer:
        'Consulting is advice and planning. Automation is building working systems. Consulting answers “what should we do?”, and automation does it. You can buy consulting without hiring us to build.',
    },
    {
      question: 'What do I get at the end?',
      answer:
        'A short written document: how work flows today, ranked opportunities, what to leave alone, a tool shortlist with rough costs, data notes and one first step. Plus a meeting to go through it.',
    },
    {
      question: 'Do I have to hire you to build what you recommend?',
      answer:
        'No. The plan is yours. It’s written so you could give it to another provider or your own team.',
    },
    {
      question: 'We don’t have an IT person. Is this still useful?',
      answer:
        'Yes. It’s designed for owners and managers without a technical team. Everything is explained in plain English, and the first step is always something you can realistically manage.',
    },
    {
      question: 'How do you handle our customer or patient data?',
      answer:
        'We work from descriptions and examples first and ask for the least access needed. For health or other sensitive information, we point out what to check, and your own advisers make the compliance decisions.',
    },
    {
      question: 'How long does it take, and what does it cost?',
      answer:
        'It depends on which engagement you choose and the size of your business. Scope, timeline and a fixed fee are agreed in writing before we start.',
    },
  ] satisfies FaqItem[],
  cta: {
    title: 'Bring your AI question to a 20-minute call',
    text: 'Tell us what you’re considering. We’ll tell you honestly whether you need consulting, a build or neither.',
  },
};
