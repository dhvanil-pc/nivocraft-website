import { CtaBand, PageIntro, Section } from '@/components/site/blocks';
import { CaseStudyIndex } from '@/components/site/CaseStudyIndex';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ROUTES } from '@/config/routes';
import { CASE_STUDIES_HUB as PAGE } from '@/content/site/case-studies';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.caseStudies });

export default function CaseStudiesPage() {
  return (
    <SiteFrame>
      <PageIntro crumbs={[{ name: 'Case Studies', path: ROUTES.caseStudies }]} {...PAGE.intro} />
      <Section id="projects" label="Projects" title="All projects">
        <CaseStudyIndex />
      </Section>
      <Section
        id="why"
        label={PAGE.note.label}
        title={PAGE.note.title}
        tone="white"
        intro={<p>{PAGE.note.text}</p>}
      />
      <CtaBand title={PAGE.cta.title} text={PAGE.cta.text} />
    </SiteFrame>
  );
}
