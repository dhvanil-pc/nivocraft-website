import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudyList } from '@/components/pages/CaseStudyList';
import { CaseStudyCard } from '@/components/sections/CaseStudyCards';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageHero } from '@/components/sections/PageHero';
import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE } from '@/content/case-studies/overview';
import { getPublishedServices } from '@/content/services';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...CASE_STUDIES_PAGE.seo, path: ROUTES.caseStudies });

export default function CaseStudiesPage() {
  const studies = getPublishedCaseStudies();
  const categories = getPublishedServices()
    .filter(({ slug }) => studies.some(({ category }) => category === slug))
    .map(({ slug, name }) => ({ id: slug, name }));

  return (
    <PageFrame>
      <PageHero
        content={CASE_STUDIES_PAGE.hero}
        breadcrumbs={[{ name: 'Case Studies', path: ROUTES.caseStudies }]}
      />
      <CaseStudyList
        categories={categories}
        items={studies.map((study) => ({
          slug: study.slug,
          category: study.category,
          card: <CaseStudyCard study={study} headingLevel="h2" />,
        }))}
      />
      <FinalCta content={CASE_STUDIES_PAGE.finalCta} />
    </PageFrame>
  );
}
