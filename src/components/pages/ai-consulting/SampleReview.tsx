import { type SampleReviewContent } from '@/types/pages/lane-c';

import styles from './SampleReview.module.css';

/** The written review as a sheet of paper, filled in for a made-up business. */
export function SampleReview({ content }: { content: SampleReviewContent }) {
  return (
    <article className={styles.sheet} aria-labelledby="sample-title">
      <p className={styles.label}>{content.label}</p>
      <h2 id="sample-title" className={styles.title}>
        {content.title}
      </h2>
      <p className={styles.business}>{content.business}</p>
      {content.sections.map((section) => (
        <div key={section.heading} className={styles.section}>
          <h3 className={styles.heading}>{section.heading}</h3>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}
