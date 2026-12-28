import { PageFrame } from '@/components/layout/PageFrame';
import { Emergencies } from '@/components/sections/Emergencies';
import { Faq } from '@/components/sections/Faq';
import { FeatureList } from '@/components/sections/FeatureList';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Journey } from '@/components/sections/Journey';
import { PageHero } from '@/components/sections/PageHero';
import { Problems } from '@/components/sections/Problems';
import { WebsiteFeature } from '@/components/sections/WebsiteFeature';
import { JsonLd } from '@/components/shared/JsonLd';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { HvacHeroVisual } from '@/components/visuals/HeroVisuals';
import { ROUTES } from '@/config/routes';
import { HVAC } from '@/content/industries/hvac';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.industry('hvac');

export const metadata = createMetadata({ ...HVAC.seo, path, card: 'hvac' });

export default function HvacPage() {
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: 'Websites and AI automation for HVAC companies',
          description: HVAC.hero.description,
          path,
          serviceType: 'HVAC website development and service request automation',
          audience: 'HVAC companies',
        })}
      />
      <PageHero
        content={HVAC.hero}
        breadcrumbs={[
          { name: 'Industries', path: ROUTES.industries },
          { name: 'HVAC', path },
        ]}
        tone="ice"
        visual={<HvacHeroVisual />}
      />
      <Problems content={HVAC.problems} />
      <Journey content={HVAC.journey} id="service-request" tone="tint" />
      <FeatureList content={HVAC.capabilities} id="capabilities" />
      <Emergencies content={HVAC.emergencies} />
      <WebsiteFeature content={HVAC.websites} id="hvac-website" />
      <Section id="demonstration" intro={HVAC.demonstration} tone="tint">
        <TextLink href={HVAC.demonstration.link.href}>{HVAC.demonstration.link.label}</TextLink>
      </Section>
      <HowItWorks content={HVAC.howItWorks} />
      <Faq content={HVAC.faq} />
      <FinalCta content={HVAC.finalCta} />
    </PageFrame>
  );
}
