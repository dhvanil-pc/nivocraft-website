import { BUSINESS } from '@/config/business';
import { ROUTES } from '@/config/routes';
import { type LegalPageContent } from '@/types/content';

/**
 * Legal pages. The text below is a plain-language draft written from what this site actually
 * does today: it has no forms, no analytics, and sets no cookies of its own; calls are booked
 * through Cal.com. A lawyer must review it before launch, and it must be updated whenever the
 * site adds analytics, forms, a chat widget or other tracking.
 *
 * To publish: set `noIndex: false` and add the routes to PUBLISHED_STATIC_ROUTES in
 * src/config/routes.ts.
 */
const UPDATED = 'Last updated: December 28, 2026.';

export const PRIVACY_POLICY: LegalPageContent = {
  title: 'Privacy Policy',
  description: 'How NivoCraft handles personal information on this website.',
  path: ROUTES.privacyPolicy,
  noIndex: true,
  sections: [
    {
      heading: 'Overview',
      paragraphs: [
        UPDATED,
        'NivoCraft builds websites and AI automation for U.S. businesses. This policy explains what personal information we collect through this website, how we use it and the choices you have. It covers this website only. It does not cover the systems we build for clients, which are handled under each client’s own agreement.',
      ],
    },
    {
      heading: 'What we collect',
      paragraphs: [
        'When you send our contact form, we receive what you enter: your name, business name, business email, website if you add it, the service you are interested in and your message.',
        'When you book a discovery call, the booking is handled by Cal.com, and the details you enter there reach us: your name, email address, the time you choose and any notes you add.',
        'Like most websites, our hosting provider receives technical information when you visit, such as your IP address, browser type, device type and the pages requested. We use this to deliver the site and keep it secure, including to limit repeated form submissions from the same address.',
        'If you email us, we keep the message and our replies.',
      ],
    },
    {
      heading: 'Do not send health information',
      paragraphs: [
        'Please do not include patient or other health information in the contact form, a booking, an email or any other message to us. A discovery call is a business conversation about your website or operations. It is not a way to share protected health information.',
      ],
    },
    {
      heading: 'How we use information',
      paragraphs: [
        'We use what you share to reply to your message, to schedule and hold the call you booked, to follow up about it and to understand whether NivoCraft can help your business. We use technical information to run, secure and improve the site.',
        'We do not sell your personal information, and we do not share it for advertising.',
      ],
    },
    {
      heading: 'Who handles information for us',
      paragraphs: [
        'We use service providers to run this site and our business: a hosting provider for the website, Cal.com for scheduling (which may connect to calendar and video tools), a workflow tool that passes contact form messages to us and an email provider for correspondence. They may process your information only to provide their service to us.',
        'We may also disclose information when the law requires it, or to protect our rights, our users or the security of the site.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        'We keep contact form, booking and email records for as long as we need them to talk with you, to serve you if you become a client and to meet legal and accounting obligations. After that we delete or anonymize them.',
      ],
    },
    {
      heading: 'Your choices',
      paragraphs: [
        'You can ask us to access, correct or delete the personal information we hold about you, and you can ask us to stop contacting you. Depending on where you live, such as California, you may have additional rights under state privacy laws. We will not treat you differently for using them. To make a request, email ' +
          BUSINESS.email +
          ' or use the contact form.',
        'You can also cancel or reschedule a booking at any time from the link in your confirmation email.',
      ],
    },
    {
      heading: 'Cookies',
      paragraphs: [
        'This website does not set cookies of its own. The booking calendar may set some when you open it.',
      ],
      link: { label: 'Read the cookie policy', href: ROUTES.cookiePolicy },
    },
    {
      heading: 'Security',
      paragraphs: [
        'We take reasonable steps to protect the information we hold, including using encrypted connections on this site. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'This website is for business owners and professionals. It is not directed to children under 13, and we do not knowingly collect information from them.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'We may update this policy as the website or our services change. The date at the top shows when it was last updated.',
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: LegalPageContent = {
  title: 'Terms & Conditions',
  description: 'The terms for using the NivoCraft website.',
  path: ROUTES.termsAndConditions,
  noIndex: true,
  sections: [
    {
      heading: 'About these terms',
      paragraphs: [
        UPDATED,
        'These terms apply to your use of the NivoCraft website. By using it, you agree to them. If you do not agree, please do not use the site. Work we do for a client is covered by a separate written agreement, and if the two differ, that agreement applies to the work.',
      ],
    },
    {
      heading: 'What this website is for',
      paragraphs: [
        'This website describes NivoCraft’s website development and AI automation services and lets you contact us or book a discovery call. The information on it is general and is not legal, medical, financial or compliance advice. Descriptions of what websites and automation can do are examples. Results depend on your business, your systems and how a project is set up, and we do not guarantee any specific outcome.',
      ],
    },
    {
      heading: 'Sample content',
      paragraphs: [
        'Conversations, customers, patients, businesses and bookings shown as examples on this site are fictional examples created to illustrate how our services work. They are not real people, clients or results. Case studies state whether a project is a demonstration, our own work or client work.',
      ],
    },
    {
      heading: 'Discovery calls',
      paragraphs: [
        'A discovery call is a short conversation to understand your business and discuss whether NivoCraft can help. It is free and creates no obligation for either side. We provide services only after we both sign a written agreement. Please do not share patient or other health information on a call or in any message to us.',
      ],
    },
    {
      heading: 'Acceptable use',
      paragraphs: [
        'Please use the website lawfully. Do not try to disrupt or gain unauthorized access to it, use it to send spam or malicious code, or copy it with automated tools in a way that harms the site or other users.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'The NivoCraft name, logo, design, text and images on this site belong to NivoCraft or its licensors. You may view and share pages for personal or internal business use, but you may not copy, modify or reuse our branding or content for other purposes without our written permission.',
      ],
    },
    {
      heading: 'Third-party services and links',
      paragraphs: [
        'The site links to and embeds third-party services, including Cal.com for booking. Those services have their own terms and privacy policies, and we are not responsible for them.',
      ],
    },
    {
      heading: 'Disclaimers and limits of liability',
      paragraphs: [
        'The website is provided “as is” and “as available.” To the fullest extent the law allows, NivoCraft disclaims all warranties, and is not liable for indirect, incidental or consequential damages arising from your use of the site. Nothing in these terms limits liability that cannot be limited by law.',
      ],
    },
    {
      heading: 'Changes and governing law',
      paragraphs: [
        'We may update these terms from time to time. The date at the top shows the latest version, and continued use means you accept the update. These terms are governed by the laws of the state in which NivoCraft is organized and the federal laws of the United States, without regard to conflict-of-law rules.',
      ],
    },
  ],
};

export const COOKIE_POLICY: LegalPageContent = {
  title: 'Cookie Policy',
  description: 'How the NivoCraft website uses cookies.',
  path: ROUTES.cookiePolicy,
  noIndex: true,
  sections: [
    {
      heading: 'What cookies are',
      paragraphs: [
        UPDATED,
        'Cookies are small text files that a website stores in your browser. Websites use them to remember settings, keep you signed in or measure how a site is used.',
      ],
    },
    {
      heading: 'Our website',
      paragraphs: [
        'The NivoCraft website does not set cookies of its own. We do not run analytics, advertising or tracking tools on it, so there is no cookie banner to manage.',
      ],
    },
    {
      heading: 'Booking calendar',
      paragraphs: [
        'When you open the booking calendar, Cal.com’s scheduling pop-up loads on top of this page from Cal.com’s servers. Cal.com may set cookies or use similar technologies to make scheduling work, keep the page secure and remember your preferences. These are controlled by Cal.com and described in its privacy policy at cal.com/privacy. Nothing from Cal.com loads until you choose to book a call.',
      ],
    },
    {
      heading: 'Fonts and hosting',
      paragraphs: [
        'The site serves its fonts and files from our own hosting, so loading a page does not send your browser to a font or ad network. Our hosting provider may keep standard server logs, such as IP address and requested pages, for security and reliability.',
      ],
    },
    {
      heading: 'Managing cookies',
      paragraphs: [
        'You can block or delete cookies in your browser settings. Blocking cookies may stop the booking calendar from working. If you prefer, you can open the Cal.com booking page directly in its own tab.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If we add analytics or other tools that use cookies, we will update this policy and ask for your consent where the law requires it before they run.',
      ],
    },
  ],
};
