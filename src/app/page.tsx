import { PageFrame } from '@/components/layout/PageFrame';
import { EnquiryDemo } from '@/components/pages/home/EnquiryDemo';
import { FounderFeature } from '@/components/pages/home/FounderFeature';
import { HomeHero } from '@/components/pages/home/HomeHero';
import { MedSpaFeature } from '@/components/pages/home/MedSpaFeature';
import { ProblemExplorer } from '@/components/pages/home/ProblemExplorer';
import { ProcessLine } from '@/components/pages/home/ProcessLine';
import { ProjectFeature } from '@/components/pages/home/ProjectFeature';
import { ServiceShowcase } from '@/components/pages/home/ServiceShowcase';
import { WhyNivoCraft } from '@/components/pages/home/WhyNivoCraft';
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
      <ProblemExplorer content={HOME.problems} />
      <ServiceShowcase content={HOME.services} problems={HOME.problems} />
      <EnquiryDemo content={HOME.demo} />
      <ProjectFeature content={HOME.project} />
      <MedSpaFeature content={HOME.medSpa} />
      <WhyNivoCraft content={HOME.why} />
      <ProcessLine content={HOME.process} />
      <FounderFeature content={HOME.founder} />
      <Faq content={HOME.faq} />
      <FinalCta content={HOME.finalCta} />
    </PageFrame>
  );
}
