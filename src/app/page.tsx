import { PageFrame } from '@/components/layout/PageFrame';
import { AutomationChapter } from '@/components/pages/home/AutomationChapter';
import { ConsultingChapter } from '@/components/pages/home/ConsultingChapter';
import { Credibility } from '@/components/pages/home/Credibility';
import { DayRail } from '@/components/pages/home/DayRail';
import { HomeHero } from '@/components/pages/home/HomeHero';
import { MedSpaSolution } from '@/components/pages/home/MedSpaSolution';
import { ProcessSteps } from '@/components/pages/home/ProcessSteps';
import { WebsiteChapter } from '@/components/pages/home/WebsiteChapter';
import { WhyAndFounder } from '@/components/pages/home/WhyAndFounder';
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
      <Credibility content={HOME.credibility} />
      <DayRail content={HOME.day} />
      <AutomationChapter content={HOME.automation} />
      <WebsiteChapter content={HOME.website} />
      <ConsultingChapter content={HOME.consulting} />
      <MedSpaSolution content={HOME.medSpa} />
      <ProcessSteps content={HOME.process} />
      <WhyAndFounder why={HOME.why} founder={HOME.founder} />
      <Faq content={HOME.faq} />
      <FinalCta content={HOME.finalCta} />
    </PageFrame>
  );
}
