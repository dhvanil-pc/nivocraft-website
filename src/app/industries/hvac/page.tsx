import { PageFrame } from '@/components/layout/PageFrame';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Emergencies } from '@/components/sections/Emergencies';
import { Faq } from '@/components/sections/Faq';
import { FeatureList } from '@/components/sections/FeatureList';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Journey } from '@/components/sections/Journey';
import { PageHero } from '@/components/sections/PageHero';
import { WebsiteFeature } from '@/components/sections/WebsiteFeature';
import { JsonLd } from '@/components/shared/JsonLd';
import { HvacHeroVisual } from '@/components/visuals/HeroVisuals';
import { ROUTES } from '@/config/routes';
import { HVAC as PAGE } from '@/content/industries/hvac';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.industry('hvac');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'hvac' });

export default function HvacPage() {
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: PAGE.service.name,
          description: PAGE.seo.description,
          path,
          serviceType: PAGE.service.type,
          audience: 'HVAC companies',
        })}
      />
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Industries', path: ROUTES.industries },
          { name: 'HVAC Companies', path },
        ]}
        visual={<HvacHeroVisual />}
      />
      <BeforeAfter content={PAGE.beforeAfter} />
      <Journey content={PAGE.journey} id="service-request" tone="mint" />
      <FeatureList content={PAGE.capabilities} id="capabilities" />
      <Emergencies content={PAGE.emergencies} />
      <WebsiteFeature content={PAGE.websites} id="hvac-website" />
      <HowItWorks content={PAGE.howItWorks} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
