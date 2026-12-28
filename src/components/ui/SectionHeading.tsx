import { type HeadlineSegment } from '@/types/sections';
import { cx } from '@/lib/utils/cx';

import styles from './SectionHeading.module.css';

export interface SectionHeadingProps {
  /** Id for the heading, used by aria-labelledby on the parent section. */
  id: string;
  eyebrow?: string;
  headline: HeadlineSegment[];
  description?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Eyebrow, h2 and optional lead paragraph shared by every section. */
export function SectionHeading({
  id,
  eyebrow,
  headline,
  description,
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cx(styles.heading, tone === 'dark' && styles.dark, className)}>
      {eyebrow && (
        <p className={cx(styles.eyebrow, tone === 'dark' && styles.eyebrowDark)}>{eyebrow}</p>
      )}
      <h2 id={id} className={styles.title}>
        {headline.map((segment, index) =>
          segment.accent ? (
            <span key={index} className={styles.accent}>
              {segment.text}
            </span>
          ) : (
            <span key={index}>{segment.text}</span>
          ),
        )}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
