import { Section } from '@/components/ui/Section';
import { type HomeCredibilityContent } from '@/types/pages/home';

import styles from './Credibility.module.css';

/** Four checkable facts in hairline columns, and what the studio does not claim. */
export function Credibility({ content }: { content: HomeCredibilityContent }) {
  return (
    <Section tight labelledBy="facts-title" className={styles.section}>
      <dl className={styles.facts}>
        {content.facts.map((fact) => (
          <div key={fact.label} className={styles.fact}>
            <dt className={`mono ${styles.label}`}>{fact.label}</dt>
            <dd className={styles.value}>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.note}>
        <h2 id="facts-title" className={styles.noteTitle}>
          {content.note.title}
        </h2>
        <p className={styles.noteText}>{content.note.text}</p>
      </div>
    </Section>
  );
}
