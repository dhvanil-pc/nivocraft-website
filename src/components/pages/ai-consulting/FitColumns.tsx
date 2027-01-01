import { type ConsultingContent } from '@/types/pages/lane-c';

import styles from './FitColumns.module.css';

/** Who consulting suits and who should go elsewhere, as two plain columns. */
export function FitColumns({ content }: { content: ConsultingContent['fit'] }) {
  return (
    <section id="fit" className={styles.section} aria-labelledby="fit-title">
      <div className={styles.container}>
        <h2 id="fit-title">{content.headline}</h2>
        <div className={styles.columns}>
          {[content.fit, content.notFit].map(({ title, items }) => (
            <div key={title}>
              <h3 className={styles.title}>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
