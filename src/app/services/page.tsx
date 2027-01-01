import { PageFrame } from '@/components/layout/PageFrame';
import { PageIntro } from '@/components/pages/services/PageIntro';
import { ServiceAnchors } from '@/components/pages/services/ServiceAnchors';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { ServiceCatalog } from '@/components/sections/ServiceCatalog';
import { ROUTES } from '@/config/routes';
import { SERVICES_PAGE as PAGE } from '@/content/services/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.services });

/** All Services: an index of the three services. */
export default function ServicesPage() {
  return (
    <PageFrame>
      <PageIntro content={PAGE.hero} breadcrumbs={[{ name: 'Services', path: ROUTES.services }]}>
        <ServiceAnchors label={PAGE.catalog.label} rows={PAGE.catalog.rows} />
      </PageIntro>
      <ServiceCatalog content={PAGE.catalog} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
