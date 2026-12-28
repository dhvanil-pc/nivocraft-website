import { Check, X } from 'lucide-react';

import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type BeforeAfterColumn, type BeforeAfterContent } from '@/types/sections';
import { cx } from '@/lib/utils/cx';

import styles from './BeforeAfter.module.css';

export interface BeforeAfterProps {
  content: BeforeAfterContent;
}

interface CompareCardProps {
  column: BeforeAfterColumn;
  tone: 'before' | 'after';
  id: string;
}

function CompareCard({ column, tone, id }: CompareCardProps) {
  const Icon = tone === 'before' ? X : Check;

  return (
    <article className={cx(styles.card, styles[tone])} aria-labelledby={id}>
      <div className={styles.head}>
        <p className={styles.pill}>{column.label}</p>
        <h3 id={id} className={styles.title}>
          {column.title}
        </h3>
      </div>
      <ul className={styles.rows} role="list">
        {column.rows.map((row) => (
          <li key={row} className={styles.row}>
            <span className={styles.chip} aria-hidden="true">
              <Icon width={16} height={16} strokeWidth={3} />
            </span>
            <span>{row}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Two equal cards comparing the same front-desk moments without and with NivoCraft. */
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

        <div className={styles.compare}>
          <Reveal className={styles.slot}>
            <CompareCard column={content.before} tone="before" id="before-after-before" />
          </Reveal>
          <Reveal variant="fade" delay={200} className={styles.vs}>
            <span aria-hidden="true">VS</span>
          </Reveal>
          <Reveal delay={100} className={styles.slot}>
            <CompareCard column={content.after} tone="after" id="before-after-after" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
