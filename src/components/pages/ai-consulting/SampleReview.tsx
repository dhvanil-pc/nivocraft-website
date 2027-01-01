import { type SampleReviewContent } from '@/types/pages/lane-c';

import styles from './SampleReview.module.css';

function Sections({ items }: { items: SampleReviewContent['sections'] }) {
  return items.map((section) => (
    <div key={section.heading} className={styles.section}>
      <h3 className={`mono ${styles.heading}`}>{section.heading}</h3>
      <ul>
        {section.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  ));
}

/** Hero artifact: the written review as a sheet of paper, filled in for a made-up business. */
export function SampleReview({ content }: { content: SampleReviewContent }) {
  return (
    <article className={`on-light ${styles.sheet}`} aria-labelledby="sample-title">
      <p className={`mono ${styles.label}`}>{content.label}</p>
      <h2 id="sample-title" className={styles.title}>
        {content.title}
      </h2>
      <p className={styles.business}>{content.business}</p>
      <Sections items={content.sections.filter((section) => !section.more)} />
      <details className={styles.more}>
        <summary>{content.moreLabel}</summary>
        <Sections items={content.sections.filter((section) => section.more)} />
      </details>
    </article>
  );
}
