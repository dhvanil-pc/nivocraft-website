import { PageFrame } from '@/components/layout/PageFrame';
import { CompareTable } from '@/components/sections/CompareTable';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageHero } from '@/components/sections/PageHero';
import { Security } from '@/components/sections/Security';
import { ServiceCatalog } from '@/components/sections/ServiceCatalog';
import { ROUTES } from '@/config/routes';
import { SERVICES_PAGE } from '@/content/services/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...SERVICES_PAGE.seo, path: ROUTES.services });

export default function ServicesPage() {
  return (
    <PageFrame>
      <PageHero
        content={SERVICES_PAGE.hero}
        breadcrumbs={[{ name: 'Services', path: ROUTES.services }]}
      />
      <ServiceCatalog content={SERVICES_PAGE.catalog} startHere={SERVICES_PAGE.compare.rows[0]} />
      <CompareTable content={SERVICES_PAGE.compare} tone="tint" />
      <Security content={SERVICES_PAGE.together} id="together" />
      <Faq content={SERVICES_PAGE.faq} />
      <FinalCta content={SERVICES_PAGE.finalCta} />
    </PageFrame>
  );
}
