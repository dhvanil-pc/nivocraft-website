import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Journey } from '@/components/sections/Journey';
import { PageHero } from '@/components/sections/PageHero';
import { Problems } from '@/components/sections/Problems';
import { ServiceCatalog } from '@/components/sections/ServiceCatalog';
import { UseCases } from '@/components/sections/UseCases';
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
      <Problems content={SERVICES_PAGE.problems} />
      <ServiceCatalog content={SERVICES_PAGE.catalog} />
      <Journey content={SERVICES_PAGE.together} />
      <UseCases content={SERVICES_PAGE.useCases} />
      <CaseStudies content={SERVICES_PAGE.caseStudies} tone="tint" />
      <HowItWorks content={SERVICES_PAGE.howItWorks} />
      <Faq content={SERVICES_PAGE.faq} />
      <FinalCta content={SERVICES_PAGE.finalCta} />
    </PageFrame>
  );
}
