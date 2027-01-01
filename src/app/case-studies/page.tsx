import { PageFrame } from '@/components/layout/PageFrame';
import { Project } from '@/components/pages/case-studies/Project';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageIntro } from '@/components/sections/PageIntro';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE as PAGE } from '@/content/case-studies/overview';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.caseStudies });

export default function CaseStudiesPage() {
  return (
    <PageFrame>
      <PageIntro
        content={PAGE.hero}
        breadcrumbs={[{ name: 'Case Studies', path: ROUTES.caseStudies }]}
      />
      {getPublishedCaseStudies().map((study, index) => (
        <Project key={study.slug} study={study} first={index === 0} />
      ))}
      <Section tone="night" tight labelledBy="reporting-title">
        <SectionHeading
          id="reporting-title"
          eyebrow={PAGE.note.eyebrow}
          headline={PAGE.note.headline}
          lead={PAGE.note.text}
        />
      </Section>
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
