import { PageFrame } from '@/components/layout/PageFrame';
import { About } from '@/components/sections/About';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Challenges } from '@/components/sections/Challenges';
// Demo section is hidden until an approved video exists; see the commented render below.
// import { Demo } from '@/components/sections/Demo';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { MidCta } from '@/components/sections/MidCta';
import { Security } from '@/components/sections/Security';
import { Solutions } from '@/components/sections/Solutions';
import { WebsiteFeature } from '@/components/sections/WebsiteFeature';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { PRIMARY_CTA } from '@/content/cta';
import { MED_SPAS } from '@/content/industries/med-spas';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.industry('med-spas');

export const metadata = createMetadata({ ...MED_SPAS.seo, path, card: 'med-spas' });

/** The original med spa landing page, with sections added for websites and the demonstration. */
export default function MedSpasPage() {
  return (
    <PageFrame cta={PRIMARY_CTA}>
      <JsonLd
        data={serviceJsonLd({
          name: 'AI receptionist and websites for med spas',
          description:
            'Custom AI receptionist, messaging automation and website development for U.S. med spas, with staff handoff for clinical questions.',
          path,
          serviceType: 'AI receptionist, appointment booking automation and website development',
          audience: 'Med spas',
        })}
      />
      <Hero
        content={MED_SPAS.hero}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: 'Industries', path: ROUTES.industries },
              { name: 'Med Spas', path },
            ]}
          />
        }
      />
      <Challenges content={MED_SPAS.challenges} />
      <Solutions content={MED_SPAS.solutions} />
      {/* Demo section hidden for now. <Demo content={MED_SPAS.demo} /> */}
      <BeforeAfter content={MED_SPAS.beforeAfter} />
      <Security content={MED_SPAS.security} />
      <CaseStudies content={MED_SPAS.caseStudies} tone="tint" />
      <WebsiteFeature content={MED_SPAS.websites} id="med-spa-website" />
      <MidCta content={MED_SPAS.midCta} />
      <HowItWorks content={MED_SPAS.howItWorks} />
      <About content={MED_SPAS.about} />
      <Faq content={MED_SPAS.faq} />
      <FinalCta content={MED_SPAS.finalCta} />
    </PageFrame>
  );
}
