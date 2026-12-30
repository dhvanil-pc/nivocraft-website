import { CtaBand, PageIntro, Section } from '@/components/site/blocks';
import { WorkCards } from '@/components/site/WorkCards';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ROUTES } from '@/config/routes';
import { CASE_STUDIES_HUB as PAGE } from '@/content/site/case-studies';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.caseStudies });

export default function CaseStudiesPage() {
  return (
    <SiteFrame>
      <PageIntro crumbs={[{ name: 'Case Studies', path: ROUTES.caseStudies }]} {...PAGE.intro} />
      <Section id="projects" title="All projects">
        <WorkCards />
      </Section>
      <Section id="why" title={PAGE.note.title} tone="mist" split>
        <div className="prose">
          <p>{PAGE.note.text}</p>
        </div>
      </Section>
      <CtaBand title={PAGE.cta.title} text={PAGE.cta.text} />
    </SiteFrame>
  );
}
