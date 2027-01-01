import { PageFrame } from '@/components/layout/PageFrame';
import { FinalCta } from '@/components/sections/FinalCta';
import { IndustryPanels } from '@/components/sections/IndustryPanels';
import { PageHero } from '@/components/sections/PageHero';
import { Problems } from '@/components/sections/Problems';
import { TextSection } from '@/components/sections/TextSection';
import { ROUTES } from '@/config/routes';
import { DISCOVERY_CTA } from '@/content/cta';
import { INDUSTRIES_PAGE as PAGE } from '@/content/industries/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.industries });

export default function IndustriesPage() {
  return (
    <PageFrame>
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[{ name: 'Industries', path: ROUTES.industries }]}
      />
      <Problems content={PAGE.problems} cta={DISCOVERY_CTA} />
      <IndustryPanels content={PAGE.overview} />
      <TextSection
        id="other"
        content={{ ...PAGE.other, paragraphs: [PAGE.other.text] }}
        tone="mint"
      />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
