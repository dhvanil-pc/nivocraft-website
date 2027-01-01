import { cx } from '@/lib/utils/cx';
import { type HeadlineSegment } from '@/types/sections';

import { Headline } from './Headline';

import styles from './SectionHeading.module.css';

export interface SectionHeadingProps {
  /** Id for the heading, used by aria-labelledby on the parent section. */
  id: string;
  eyebrow?: string;
  headline: string | HeadlineSegment[];
  lead?: string;
  /** Older name for `lead`. */
  description?: string;
  /** Only needed to force night colours; inside a night Section it is automatic. */
  tone?: 'light' | 'night' | 'dark';
  className?: string;
}

/** Optional mono eyebrow, h2 and lead, stacked above the section's content. */
export function SectionHeading({
  id,
  eyebrow,
  headline,
  lead,
  description,
  tone,
  className,
}: SectionHeadingProps) {
  const text = lead ?? description;
  return (
    <div
      className={cx(styles.heading, (tone === 'night' || tone === 'dark') && 'on-night', className)}
    >
      {eyebrow && <p className={cx('mono', styles.eyebrow)}>{eyebrow}</p>}
      <h2 id={id}>{typeof headline === 'string' ? headline : <Headline segments={headline} />}</h2>
      {text && <p className={cx('lead', styles.lead)}>{text}</p>}
    </div>
  );
}
