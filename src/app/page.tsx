import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { IndustryPanels } from '@/components/sections/IndustryPanels';
import { Journey } from '@/components/sections/Journey';
import { PageHero } from '@/components/sections/PageHero';
import { Problems } from '@/components/sections/Problems';
import { ServiceLanes } from '@/components/sections/ServiceLanes';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { HomeHeroVisual } from '@/components/visuals/HeroVisuals';
import { ROUTES } from '@/config/routes';
import { HOME } from '@/content/home';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...HOME.seo, path: ROUTES.home });

/** Agency home page. Copy lives in src/content/home.ts. */
export default function HomePage() {
  return (
    <PageFrame>
      <PageHero content={HOME.hero} size="large" visual={<HomeHeroVisual />} />
      <Problems content={HOME.problems} />
      <ServiceLanes content={HOME.services} />
      <Journey content={HOME.together} />
      <IndustryPanels content={HOME.industries} />
      <CaseStudies content={HOME.caseStudies} tone="tint" />
      <HowItWorks content={HOME.howItWorks} />
      <WhyChoose content={HOME.why} />
      <Faq content={HOME.faq} />
      <FinalCta content={HOME.finalCta} />
    </PageFrame>
  );
}
