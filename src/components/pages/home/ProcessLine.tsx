import { type HomeProcessContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ProcessLine.module.css';

/** Four steps on one line: across on wide screens, down on phones. */
export function ProcessLine({ content }: { content: HomeProcessContent }) {
  return (
    <section className={styles.section} aria-labelledby="process-title">
      <div className={base.container}>
        <h2 id="process-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <ol className={styles.steps}>
          {content.steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {index + 1}
              </span>
              <div className={styles.body}>
                <h3>{step.title}</h3>
                <p className={styles.description}>{step.description}</p>
                <p className={styles.receive}>
                  <strong>{content.receiveLabel}:</strong> {step.receive}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
