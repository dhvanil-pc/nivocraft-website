import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';

import { RailObserver } from './RailObserver';

import styles from './TimeRail.module.css';

/** The operating-day rail: an ordered list of TimeRailItem. */
export function TimeRail({ children, className }: { children: ReactNode; className?: string }) {
  return <RailObserver className={cx(styles.rail, className)}>{children}</RailObserver>;
}

export interface TimeRailItemProps {
  id?: string;
  /** Mono timestamp, e.g. "9:47 PM". */
  time: string;
  /** Mono context after the time, e.g. "After hours". */
  label?: string;
  title: string;
  titleAs?: 'h3' | 'h4';
  /** Body text under the title. */
  children?: ReactNode;
  /** Usually Chip elements. */
  chips?: ReactNode;
  /** Screenshot, chat, calendar or document: right of the text on desktop, below it on mobile. */
  artifact?: ReactNode;
}

/** One timed moment: stamp, heading, text, chips and an artifact. */
export function TimeRailItem({
  id,
  time,
  label,
  title,
  titleAs: Title = 'h3',
  children,
  chips,
  artifact,
}: TimeRailItemProps) {
  return (
    <li id={id} className={styles.item} data-rail-item="">
      <span className={styles.dot} aria-hidden="true" />
      <div className={cx(styles.content, Boolean(artifact) && styles.split)}>
        <div>
          <p className={cx('mono', styles.stamp)}>
            {time}
            {label && ` · ${label}`}
          </p>
          <Title className={styles.title}>{title}</Title>
          {children && <div className={styles.body}>{children}</div>}
          {chips && <div className={styles.chips}>{chips}</div>}
        </div>
        {artifact && <div className={styles.artifact}>{artifact}</div>}
      </div>
    </li>
  );
}
