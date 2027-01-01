import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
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

function Rows({ rows, className }: { rows: string[]; className?: string }) {
  return (
    <ul className={className} role="list">
      {rows.map((row) => (
        <li key={row} className={styles.row}>
          {row}
        </li>
      ))}
    </ul>
  );
}

function CompareColumn({ column, tone, id }: CompareColumnProps) {
  return (
    <article className={cx(styles.column, styles[tone])} aria-labelledby={id}>
      <div className={styles.head}>
        <p className={styles.label}>{column.label}</p>
        <h3 id={id} className={styles.title}>
          {column.title}
        </h3>
      </div>
      <Rows rows={column.rows} className={styles.rows} />
      {/* Phones start with the "before" rows closed. CSS shows one of the two lists. */}
      {tone === 'before' && (
        <details className={styles.closed}>
          <summary>Show these four moments</summary>
          <Rows rows={column.rows} />
        </details>
      )}
    </article>
  );
}

/** Two ruled columns comparing the same front-desk moments without and with NivoCraft. */
export function BeforeAfter({ content }: BeforeAfterProps) {
  return (
    <section id="before-after" className={styles.section} aria-labelledby="before-after-title">
      <div className={styles.container}>
        <Reveal>
          <SectionHeading
            id="before-after-title"
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
          />
        </Reveal>

        <Reveal className={styles.compare}>
          <CompareColumn column={content.before} tone="before" id="before-after-before" />
          <CompareColumn column={content.after} tone="after" id="before-after-after" />
        </Reveal>
      </div>
    </section>
  );
}
