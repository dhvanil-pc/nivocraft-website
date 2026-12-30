import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Checklist } from '@/components/sections/Checklist';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Offerings } from '@/components/sections/Offerings';
import { PageHero } from '@/components/sections/PageHero';
import { TechStack } from '@/components/sections/TechStack';
import { JsonLd } from '@/components/shared/JsonLd';
import { WebsiteHeroVisual } from '@/components/visuals/HeroVisuals';
import { ROUTES } from '@/config/routes';
import { WEBSITE_DEVELOPMENT as PAGE } from '@/content/services/website-development';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.service('website-development');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'website-development' });

export default function WebsiteDevelopmentPage() {
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: PAGE.service.name,
          description: PAGE.seo.description,
          path,
          serviceType: PAGE.service.type,
          offerings: PAGE.offerings.items.map(({ id, headline }) => ({
            name: headline,
            path: ROUTES.service('website-development', id),
          })),
        })}
      />
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'Website Development', path },
        ]}
        visual={<WebsiteHeroVisual />}
      />
      <Checklist content={PAGE.included} id="included" tone="navy" />
      <Offerings service="website-development" content={PAGE.offerings} />
      <CaseStudies content={PAGE.caseStudies} tone="tint" />
      <HowItWorks content={PAGE.howItWorks} />
      <TechStack content={PAGE.stack} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
