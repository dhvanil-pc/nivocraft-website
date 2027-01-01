import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudyArticle } from '@/components/pages/case-studies/CaseStudyArticle';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { getCaseStudy, getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE } from '@/content/case-studies/overview';
import { caseStudyJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

/** Only published studies exist as pages; every other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return createMetadata({ ...study.seo, path: ROUTES.caseStudy(study.slug) });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <PageFrame>
      <JsonLd
        data={caseStudyJsonLd({
          name: study.title,
          description: study.summary,
          path: ROUTES.caseStudy(study.slug),
          about: study.industry,
          image: 'image' in study.featured ? study.featured.image.src : undefined,
        })}
      />
      <CaseStudyArticle study={study} />
      <FinalCta content={CASE_STUDIES_PAGE.finalCta} />
    </PageFrame>
  );
}
