import { PageFrame } from '@/components/layout/PageFrame';
import { BuildLedger } from '@/components/pages/website-development/BuildLedger';
import { CaseStudyViews } from '@/components/pages/website-development/CaseStudyViews';
import { ExampleSite } from '@/components/pages/website-development/ExampleSite';
import { IncludedList } from '@/components/pages/website-development/IncludedList';
import { ReviewPoints } from '@/components/pages/website-development/ReviewPoints';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageIntro } from '@/components/sections/PageIntro';
import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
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
          offerings: PAGE.offerings.groups
            .flatMap(({ items }) => items)
            .map(({ id, headline }) => ({
              name: headline,
              path: ROUTES.service('website-development', id),
            })),
        })}
      />
      <PageIntro
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'Website Development', path },
        ]}
        artifact={<ExampleSite site={PAGE.example} />}
      >
        {PAGE.hero.primaryCta && (
          <Button href={PAGE.hero.primaryCta.href} arrow>
            {PAGE.hero.primaryCta.label}
          </Button>
        )}
      </PageIntro>
      <BuildLedger content={PAGE.offerings} />
      <CaseStudyViews project={PAGE.project} views={PAGE.views} />
      <ReviewPoints content={PAGE.review} />
      <IncludedList content={PAGE.included} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
