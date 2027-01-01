import { type Metadata } from 'next';

import { PageFrame } from '@/components/layout/PageFrame';
import { MessagePage } from '@/components/pages/MessagePage';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: 'Home', href: ROUTES.home },
  { label: 'Services', href: ROUTES.services },
  { label: 'Case studies', href: ROUTES.caseStudies },
  { label: 'Contact Us', href: ROUTES.contact },
];

export default function NotFound() {
  return (
    <PageFrame>
      <MessagePage eyebrow="Error 404" title="We couldn’t find that page">
        <p>The address may be wrong, or the page may have moved. These are good places to go.</p>
        <ul>
          {LINKS.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
      </MessagePage>
    </PageFrame>
  );
}
