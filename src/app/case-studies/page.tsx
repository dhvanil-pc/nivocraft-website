import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageHero } from '@/components/sections/PageHero';
import { TextSection } from '@/components/sections/TextSection';
import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE as PAGE } from '@/content/case-studies/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.caseStudies });

export default function CaseStudiesPage() {
  return (
    <PageFrame>
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[{ name: 'Case Studies', path: ROUTES.caseStudies }]}
      />
      <CaseStudies
        content={{
          headline: [{ text: 'All ' }, { text: 'projects', accent: true }],
          slugs: getPublishedCaseStudies().map(({ slug }) => slug),
        }}
      />
      <TextSection id="why" content={{ ...PAGE.note, paragraphs: [PAGE.note.text] }} tone="mint" />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
