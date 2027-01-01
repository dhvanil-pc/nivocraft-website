import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';
import { type SectionIntro } from '@/types/sections';

import { SectionHeading } from './SectionHeading';

import styles from './Section.module.css';

export type SectionTone = 'canvas' | 'sand' | 'night';

export interface SectionProps {
  id?: string;
  /** canvas (default), the one quiet sand band, or the one night band per page. */
  tone?: SectionTone;
  tight?: boolean;
  /** Renders a SectionHeading above the content and labels the section with it. Needs `id`. */
  intro?: SectionIntro;
  /** Id of a heading inside `children`, when `intro` is not used. */
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}

/** A full-width band with the shared block padding and container. Headings sit above content. */
export function Section({
  id,
  tone = 'canvas',
  tight,
  intro,
  labelledBy,
  children,
  className,
}: SectionProps) {
  const titleId = intro && id ? `${id}-title` : labelledBy;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cx(
        styles.section,
        styles[tone],
        tone === 'night' && 'on-night',
        tight && styles.tight,
        className,
      )}
    >
      <div className="container">
        {intro && (
          <SectionHeading
            id={`${id}-title`}
            eyebrow={intro.eyebrow}
            headline={intro.headline}
            lead={intro.description}
            className={styles.intro}
          />
        )}
        {children}
      </div>
    </section>
  );
}
