import { type HumanLineContent } from '@/types/pages/services';

import styles from './Bands.module.css';

/** What runs unattended beside what a person keeps. */
export function HumanLine({ content }: { content: HumanLineContent }) {
  return (
    <section id="limits" className={styles.stone} aria-labelledby="limits-title">
      <div className={styles.container}>
        <h2 id="limits-title" className={styles.title}>
          {content.headline}
        </h2>
        <div className={styles.columns}>
          {content.columns.map((column) => (
            <div key={column.title}>
              <h3 className={styles.columnTitle}>{column.title}</h3>
              <ul className={styles.rows}>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.note}>{content.note}</p>
      </div>
    </section>
  );
}
