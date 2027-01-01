import { PageFrame } from '@/components/layout/PageFrame';
import { ProjectList } from '@/components/pages/case-studies/ProjectList';
import { FinalCta } from '@/components/sections/FinalCta';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Headline } from '@/components/ui/Headline';
import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE as PAGE } from '@/content/case-studies/overview';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.caseStudies });

export default function CaseStudiesPage() {
  return (
    <PageFrame>
      <header className={styles.hero}>
        <div className={styles.container}>
          <Breadcrumbs items={[{ name: 'Case Studies', path: ROUTES.caseStudies }]} />
          <h1 className={styles.title}>
            <Headline segments={PAGE.hero.headline} />
          </h1>
          <p className={styles.lead}>{PAGE.hero.description}</p>
        </div>
      </header>
      <ProjectList studies={getPublishedCaseStudies()} />
      <div className={styles.container}>
        <p className={styles.policy}>{PAGE.note.text}</p>
      </div>
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
