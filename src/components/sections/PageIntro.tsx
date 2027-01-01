import { type ReactNode } from 'react';

import { Breadcrumbs } from '@/components/sections/Breadcrumbs';
import { Headline } from '@/components/ui/Headline';
import { type BreadcrumbItem } from '@/lib/seo/json-ld';
import { cx } from '@/lib/utils/cx';
import { type HeadlineSegment } from '@/types/sections';

import styles from './PageIntro.module.css';

export interface PageIntroProps {
  content: { headline: string | HeadlineSegment[]; description: string };
  breadcrumbs: BreadcrumbItem[];
  /** The h1 with markup, e.g. to keep a name on one line. Its text must match `content.headline`. */
  title?: ReactNode;
  /** Mono line above the h1. */
  eyebrow?: string;
  /** CTAs and links under the lead. */
  children?: ReactNode;
  /** Right of the text from 1024px, below it on smaller screens. */
  artifact?: ReactNode;
  /** `start` lines a tall artifact up with the top of the text. */
  align?: 'center' | 'start';
  className?: string;
}

/** The standard inner-page hero: trail, eyebrow, h1, lead, actions and an optional artifact. */
export function PageIntro({
  content,
  breadcrumbs,
  title,
  eyebrow,
  children,
  artifact,
  align = 'center',
  className,
}: PageIntroProps) {
  const { headline, description } = content;
  return (
    <section className={cx(styles.intro, className)} aria-labelledby="page-title">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div
          className={cx(
            styles.layout,
            Boolean(artifact) && styles.split,
            align === 'start' && styles.start,
          )}
        >
          <div className={styles.copy}>
            {eyebrow && <p className={cx('mono', styles.eyebrow)}>{eyebrow}</p>}
            <h1 id="page-title" className={styles.title}>
              {title ??
                (typeof headline === 'string' ? headline : <Headline segments={headline} />)}
            </h1>
            <p className={cx('lead', styles.lead)}>{description}</p>
            {children && <div className={styles.actions}>{children}</div>}
          </div>
          {artifact && <div className={styles.artifact}>{artifact}</div>}
        </div>
      </div>
    </section>
  );
}
