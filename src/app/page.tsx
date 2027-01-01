import { PageFrame } from '@/components/layout/PageFrame';
import { EnquiryDemo } from '@/components/pages/home/EnquiryDemo';
import { FounderNote } from '@/components/pages/home/FounderNote';
import { HomeHero } from '@/components/pages/home/HomeHero';
import { MedSpaNote } from '@/components/pages/home/MedSpaNote';
import { ProcessLine } from '@/components/pages/home/ProcessLine';
import { ProjectFeature } from '@/components/pages/home/ProjectFeature';
import { ServiceLedger } from '@/components/pages/home/ServiceLedger';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { FOUNDER } from '@/content/founder';
import { HOME } from '@/content/home';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...HOME.seo, path: ROUTES.home });

/** Home page. Copy lives in src/content/home.ts. */
export default function HomePage() {
  return (
    <PageFrame>
      <JsonLd data={personJsonLd({ name: FOUNDER.name, jobTitle: FOUNDER.role })} />
      <HomeHero content={HOME.hero} />
      <ServiceLedger content={HOME.services} />
      <EnquiryDemo content={HOME.demo} />
      <ProjectFeature content={HOME.project} />
      <MedSpaNote content={HOME.medSpa} />
      <FounderNote content={HOME.founder} />
      <ProcessLine content={HOME.process} />
      <Faq content={HOME.faq} />
      <FinalCta content={HOME.finalCta} />
    </PageFrame>
  );
}
