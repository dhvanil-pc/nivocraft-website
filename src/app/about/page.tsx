import { PageFrame } from '@/components/layout/PageFrame';
import {
  CompanyFacts,
  FounderNote,
  FounderPortrait,
  Principles,
  Story,
} from '@/components/pages/about/AboutSections';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageIntro } from '@/components/sections/PageIntro';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { ABOUT as PAGE } from '@/content/about';
import { FOUNDER } from '@/content/founder';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.about });

export default function AboutPage() {
  return (
    <PageFrame>
      <JsonLd
        data={personJsonLd({
          name: FOUNDER.name,
          jobTitle: FOUNDER.role,
          sameAs: FOUNDER.linkedin ? [FOUNDER.linkedin.href] : undefined,
        })}
      />
      <PageIntro
        content={PAGE.hero}
        breadcrumbs={[{ name: 'About Us', path: ROUTES.about }]}
        artifact={<FounderPortrait founder={FOUNDER} />}
      />
      <CompanyFacts items={PAGE.facts} />
      <FounderNote founder={FOUNDER} headline={PAGE.letterHeadline} letter={PAGE.letter} />
      <Principles content={PAGE.principles} />
      <Story story={PAGE.story} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
