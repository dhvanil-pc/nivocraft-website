import { Section } from '@/components/ui/Section';
import { type HumanLineContent } from '@/types/pages/services';

import styles from './Closing.module.css';

/** What runs unattended beside what a person keeps. */
export function HumanLine({ content }: { content: HumanLineContent }) {
  return (
    <Section id="limits" tone="sand" intro={{ headline: [{ text: content.headline }] }}>
      <div className={styles.columns}>
        {content.columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            <ul className={styles.rows}>
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className={styles.note}>{content.note}</p>
    </Section>
  );
}
