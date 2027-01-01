import { type AboutLedgerContent } from '@/types/pages/lane-c';

import styles from './CompanyRecord.module.css';

/** Verified company facts as a ruled list. */
export function CompanyFacts({ items }: { items: AboutLedgerContent['facts'] }) {
  return (
    <section className={styles.facts} aria-label="Company facts">
      <dl className={styles.container}>
        {items.map(({ term, value }) => (
          <div key={term} className={styles.fact}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** How we work, one ruled row per principle. */
export function Principles({ content }: { content: AboutLedgerContent['principles'] }) {
  return (
    <section id="principles" className={styles.principles} aria-labelledby="principles-title">
      <div className={styles.container}>
        <h2 id="principles-title">{content.headline}</h2>
        <ul className={styles.list}>
          {content.items.map(({ title, description }) => (
            <li key={title} className={styles.principle}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
