import { PageFrame } from '@/components/layout/PageFrame';
import { CompanyFacts, Principles } from '@/components/pages/about/CompanyRecord';
import { FounderLetter } from '@/components/pages/about/FounderLetter';
import { PageIntro } from '@/components/pages/services/PageIntro';
import { FinalCta } from '@/components/sections/FinalCta';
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
      <PageIntro content={PAGE.hero} breadcrumbs={[{ name: 'About Us', path: ROUTES.about }]} />
      <FounderLetter founder={FOUNDER} letter={PAGE.letter} story={PAGE.story} />
      <CompanyFacts items={PAGE.facts} />
      <Principles content={PAGE.principles} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
