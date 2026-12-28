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
        <p>The link may be old or mistyped. One of these might be what you were after:</p>
        <ul>
          <li>
            <TextLink href={ROUTES.home}>Home page</TextLink>
          </li>
          <li>
            <TextLink href={ROUTES.services}>All services</TextLink>
          </li>
          <li>
            <TextLink href={ROUTES.caseStudies}>Case studies</TextLink>
          </li>
          <li>
            <TextLink href={ROUTES.contact}>Contact us</TextLink>
          </li>
        </ul>
      </MessagePage>
    </PageFrame>
  );
}
