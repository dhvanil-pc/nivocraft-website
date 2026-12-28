import { PageFrame } from '@/components/layout/PageFrame';
import { DefinitionList } from '@/components/sections/DefinitionList';
import { FinalCta } from '@/components/sections/FinalCta';
import { IndustryPanels } from '@/components/sections/IndustryPanels';
import { PageHero } from '@/components/sections/PageHero';
import { ROUTES } from '@/config/routes';
import { INDUSTRIES_PAGE } from '@/content/industries/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...INDUSTRIES_PAGE.seo, path: ROUTES.industries });

export default function IndustriesPage() {
  return (
    <PageFrame>
      <PageHero
        content={INDUSTRIES_PAGE.hero}
        breadcrumbs={[{ name: 'Industries', path: ROUTES.industries }]}
      />
      <IndustryPanels content={INDUSTRIES_PAGE.overview} hideHeading />
      <DefinitionList content={INDUSTRIES_PAGE.approach} id="approach" tone="tint" />
      <FinalCta content={INDUSTRIES_PAGE.finalCta} />
    </PageFrame>
  );
}
