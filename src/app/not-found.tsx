import { type Metadata } from 'next';

import { PageFrame } from '@/components/layout/PageFrame';
import { MessagePage } from '@/components/pages/MessagePage';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageFrame endsOn="light">
      <MessagePage title="We couldn’t find that page">
        <ul>
          <li>
            <TextLink href={ROUTES.home}>Home</TextLink>
          </li>
          <li>
            <TextLink href={ROUTES.services}>Services</TextLink>
          </li>
          <li>
            <TextLink href={ROUTES.contact}>Contact Us</TextLink>
          </li>
        </ul>
      </MessagePage>
    </PageFrame>
  );
}
