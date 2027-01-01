import { type ConsultingContent } from '@/types/pages/lane-c';

import styles from './EngagementList.module.css';

const FACTS = [
  ['chooseWhen', 'Choose this when'],
  ['receive', 'You receive'],
  ['scope', 'Scope'],
] as const;

/** The ways to hire us for advice, one ruled row each. */
export function EngagementList({ content }: { content: ConsultingContent['engagements'] }) {
  return (
    <section id="engagements" className={styles.section} aria-labelledby="engagements-title">
      <div className={styles.container}>
        <h2 id="engagements-title">{content.headline}</h2>
        <p className={styles.description}>{content.description}</p>
        <div className={styles.list}>
          {content.items.map((item) => (
            <div key={item.id} id={item.id} className={styles.row}>
              <h3 className={styles.title}>{item.title}</h3>
              {item.note && <p className={styles.note}>{item.note}</p>}
              <dl className={styles.facts}>
                {FACTS.map(([key, term]) => (
                  <div key={key}>
                    <dt>{term}</dt>
                    <dd>{item[key]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
