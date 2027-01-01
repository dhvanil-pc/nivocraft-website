import { PageFrame } from '@/components/layout/PageFrame';
import { ServiceChapters } from '@/components/pages/services/ServiceChapters';
import { StartGuide } from '@/components/pages/services/StartGuide';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageIntro } from '@/components/sections/PageIntro';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { DISCOVERY_CTA } from '@/content/cta';
import { SERVICES_PAGE as PAGE } from '@/content/services/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.services });

/** All Services: the three services compared, then which one to start with. */
export default function ServicesPage() {
  return (
    <PageFrame>
      <PageIntro content={PAGE.hero} breadcrumbs={[{ name: 'Services', path: ROUTES.services }]}>
        <Button href={DISCOVERY_CTA.href} arrow>
          {DISCOVERY_CTA.label}
        </Button>
      </PageIntro>
      <ServiceChapters content={PAGE.catalog} />
      <StartGuide content={PAGE.catalog} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
