import { PageFrame } from '@/components/layout/PageFrame';
import { BuildLedger } from '@/components/pages/website-development/BuildLedger';
import { IncludedList } from '@/components/pages/website-development/IncludedList';
import { ReviewPoints } from '@/components/pages/website-development/ReviewPoints';
import { WebsiteHero } from '@/components/pages/website-development/WebsiteHero';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/shared/JsonLd';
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
      <WebsiteHero
        content={PAGE.hero}
        views={PAGE.views}
        project={PAGE.project}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'Website Development', path },
        ]}
      />
      <BuildLedger content={PAGE.offerings} />
      <IncludedList content={PAGE.included} />
      <ReviewPoints content={PAGE.review} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
