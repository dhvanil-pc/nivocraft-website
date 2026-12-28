import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { DefinitionList } from '@/components/sections/DefinitionList';
import { Faq } from '@/components/sections/Faq';
import { FeatureList } from '@/components/sections/FeatureList';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Journey } from '@/components/sections/Journey';
import { Offerings } from '@/components/sections/Offerings';
import { PageHero } from '@/components/sections/PageHero';
import { TechStack } from '@/components/sections/TechStack';
import { JsonLd } from '@/components/shared/JsonLd';
import { WebsiteHeroVisual } from '@/components/visuals/HeroVisuals';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { WEBSITE_DEVELOPMENT } from '@/content/services/website-development';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const service = getService('website-development');
const path = ROUTES.service(service.slug);

export const metadata = createMetadata({
  ...WEBSITE_DEVELOPMENT.seo,
  path,
  card: 'website-development',
});

export default function WebsiteDevelopmentPage() {
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: 'Website development services',
          description: service.summary,
          path,
          serviceType: 'Website design and development',
          offerings: service.offerings.map(({ id, name }) => ({
            name,
            path: ROUTES.service(service.slug, id),
          })),
        })}
      />
      <PageHero
        content={WEBSITE_DEVELOPMENT.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: service.name, path },
        ]}
        visual={<WebsiteHeroVisual />}
      />
      <Offerings service={service.slug} content={WEBSITE_DEVELOPMENT.offerings} />
      <FeatureList content={WEBSITE_DEVELOPMENT.standards} id="standards" tone="mint" />
      <Journey content={WEBSITE_DEVELOPMENT.together} />
      <CaseStudies content={WEBSITE_DEVELOPMENT.caseStudies} />
      <DefinitionList content={WEBSITE_DEVELOPMENT.ownership} id="ownership" tone="tint" />
      <HowItWorks content={WEBSITE_DEVELOPMENT.howItWorks} />
      <TechStack content={WEBSITE_DEVELOPMENT.stack} />
      <Faq content={WEBSITE_DEVELOPMENT.faq} />
      <FinalCta content={WEBSITE_DEVELOPMENT.finalCta} />
    </PageFrame>
  );
}
