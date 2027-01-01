import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './Ledger.module.css';

export interface LedgerRow {
  id?: string;
  title: string;
  detail?: ReactNode;
  /** Short mono tag above the title. */
  meta?: string;
  icon?: ReactNode;
}

export interface LedgerProps {
  rows: LedgerRow[];
  /** `rows` (default) stacks hairline rows; `columns` puts them side by side from 1024px. */
  layout?: 'rows' | 'columns';
  /** Make titles headings when the ledger is the section's outline. */
  titleAs?: 'h3' | 'h4' | 'p';
  className?: string;
}

/** Hairline-separated list for facts, deliverables and principles. */
export function Ledger({ rows, layout = 'rows', titleAs: Title = 'p', className }: LedgerProps) {
  return (
    <ul className={cx(styles.ledger, styles[layout], className)}>
      {rows.map((row) => (
        <li key={row.id ?? row.title} id={row.id} className={styles.row}>
          <div className={styles.head}>
            {row.icon}
            <div>
              {row.meta && <p className={cx('mono', styles.meta)}>{row.meta}</p>}
              <Title className={styles.title}>{row.title}</Title>
            </div>
          </div>
          {row.detail && <div className={styles.detail}>{row.detail}</div>}
        </li>
      ))}
    </ul>
  );
}
