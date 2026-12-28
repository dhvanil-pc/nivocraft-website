import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';
import { type SectionIntro } from '@/types/sections';

import { Reveal } from './Reveal';
import styles from './Section.module.css';
import { SectionHeading } from './SectionHeading';

export type SectionTone = 'white' | 'tint' | 'mint' | 'navy';

export interface SectionProps {
  id: string;
  intro: SectionIntro;
  tone?: SectionTone;
  /** Heading above the content (default), or beside it on large screens. */
  layout?: 'stack' | 'split';
  /** Extra content under the heading, such as a link or a label. */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Standard page section: background, container, heading and content. */
export function Section({
  id,
  intro,
  tone = 'white',
  layout = 'stack',
  aside,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(styles.section, styles[tone], className)}
    >
      <div className={cx(styles.container, layout === 'split' && styles.split)}>
        <Reveal className={styles.head}>
          <SectionHeading
            id={`${id}-title`}
            eyebrow={intro.eyebrow}
            headline={intro.headline}
            description={intro.description}
            tone={tone === 'navy' ? 'dark' : 'light'}
            className={cx(layout === 'split' && styles.splitHeading)}
          />
          {aside && <div className={styles.aside}>{aside}</div>}
        </Reveal>
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  );
}
