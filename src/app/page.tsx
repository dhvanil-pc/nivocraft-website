import { PageFrame } from '@/components/layout/PageFrame';
import { About } from '@/components/sections/About';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { IndustryPanels } from '@/components/sections/IndustryPanels';
import { Journey } from '@/components/sections/Journey';
import { PageHero } from '@/components/sections/PageHero';
import { Problems } from '@/components/sections/Problems';
import { ServiceLanes } from '@/components/sections/ServiceLanes';
import { JsonLd } from '@/components/shared/JsonLd';
import { HomeHeroVisual } from '@/components/visuals/HeroVisuals';
import { ROUTES } from '@/config/routes';
import { DISCOVERY_CTA } from '@/content/cta';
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
      <PageHero content={HOME.hero} visual={<HomeHeroVisual />} />
      <Problems content={HOME.problems} cta={DISCOVERY_CTA} />
      <ServiceLanes content={HOME.services} />
      <Journey content={HOME.journey} />
      <IndustryPanels content={HOME.industries} />
      <CaseStudies content={HOME.caseStudies} tone="tint" />
      <HowItWorks content={HOME.howItWorks} />
      <About content={HOME.about} />
      <Faq content={HOME.faq} />
      <FinalCta content={HOME.finalCta} />
    </PageFrame>
  );
}
