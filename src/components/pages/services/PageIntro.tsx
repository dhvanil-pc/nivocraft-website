import { type ReactNode } from 'react';

import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Headline } from '@/components/ui/Headline';
import { type BreadcrumbItem } from '@/lib/seo/json-ld';
import { type PageIntroContent } from '@/types/pages/lane-c';

import styles from './PageIntro.module.css';

export interface PageIntroProps {
  content: PageIntroContent;
  breadcrumbs: BreadcrumbItem[];
  /** Actions or links under the lead. */
  children?: ReactNode;
  /** A bounded object beside the copy on large screens and after it on small ones. */
  aside?: ReactNode;
}

/** Left-aligned page opening on paper: trail, h1 and lead. */
export function PageIntro({ content, breadcrumbs, children, aside }: PageIntroProps) {
  return (
    <section className={styles.intro} aria-labelledby="page-title">
      <div className={aside ? `${styles.container} ${styles.split}` : styles.container}>
        <div className={styles.copy}>
          <Breadcrumbs items={breadcrumbs} />
          <h1 id="page-title" className={styles.title}>
            <Headline segments={content.headline} />
          </h1>
          <p className={styles.lead}>{content.description}</p>
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
