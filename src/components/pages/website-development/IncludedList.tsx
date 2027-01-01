import { type WebsitePage } from '@/types/pages/services';

import styles from './Website.module.css';

export function IncludedList({ content }: { content: WebsitePage['included'] }) {
  return (
    <section id="included" className={styles.sectionEnd} aria-labelledby="included-title">
      <div className={styles.container}>
        <h2 id="included-title" className={styles.title}>
          {content.headline}
        </h2>
        <p className={styles.lead}>{content.description}</p>
        <ul className={styles.checklist}>
          {content.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
