import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageHero } from '@/components/sections/PageHero';
import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE as PAGE } from '@/content/case-studies/overview';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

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
      >
        <div className={styles.note}>
          <p className={styles.eyebrow}>{PAGE.note.eyebrow}</p>
          <h3>{PAGE.note.headline.map(({ text }) => text).join('')}</h3>
          <p>{PAGE.note.text}</p>
        </div>
      </CaseStudies>
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
