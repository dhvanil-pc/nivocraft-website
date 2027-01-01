import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { type BeforeAfterColumn, type BeforeAfterContent } from '@/types/sections';
import { cx } from '@/lib/utils/cx';

import styles from './BeforeAfter.module.css';

export interface BeforeAfterProps {
  content: BeforeAfterContent;
}

interface CompareColumnProps {
  column: BeforeAfterColumn;
  tone: 'before' | 'after';
  id: string;
}

function CompareColumn({ column, tone, id }: CompareColumnProps) {
  return (
    <article className={cx(styles.column, styles[tone])} aria-labelledby={id}>
      <div className={styles.head}>
        <p className={`mono ${styles.label}`}>{column.label}</p>
        <h3 id={id} className={styles.title}>
          {column.title}
        </h3>
      </div>
      <ul className={styles.rows} role="list">
        {column.rows.map((row) => (
          <li key={row} className={styles.row}>
            {row}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Two ruled columns comparing the same front-desk moments without and with NivoCraft. */
export function BeforeAfter({ content }: BeforeAfterProps) {
  return (
    <Section id="before-after" intro={content}>
      <Reveal className={styles.compare}>
        <CompareColumn column={content.before} tone="before" id="before-after-before" />
        <CompareColumn column={content.after} tone="after" id="before-after-after" />
      </Reveal>
    </Section>
  );
}
