import { type HomeProcessContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ProcessLine.module.css';

/** Four steps on one line: across on wide screens, down on phones. */
export function ProcessLine({ content }: { content: HomeProcessContent }) {
  return (
    <section className={base.section} aria-labelledby="process-title">
      <div className={base.container}>
        <h2 id="process-title" className={base.title}>
          {content.headline}
        </h2>
        <ol className={styles.steps}>
          {content.steps.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
              <p className={styles.receive}>
                <strong>{content.receiveLabel}:</strong> {step.receive}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
