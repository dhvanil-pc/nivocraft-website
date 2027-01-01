'use client';

import { useState } from 'react';

import { cx } from '@/lib/utils/cx';
import { type HomeProblemsContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ProblemExplorer.module.css';

/**
 * Five everyday gaps. Choosing one shows its sample log: under the title on small screens and
 * beside the list on large ones. Every log is in the HTML, and all show without scripts.
 */
export function ProblemExplorer({ content }: { content: HomeProblemsContent }) {
  const [selected, setSelected] = useState(content.items[0]?.id);

  return (
    <section id="problems" className={base.section} aria-labelledby="problems-title">
      <div className={base.container}>
        <h2 id="problems-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <div className={styles.explorer}>
          {content.items.map((item) => {
            const active = item.id === selected;
            return (
              <div key={item.id} className={styles.item}>
                <div className={cx(styles.head, active && styles.active)}>
                  <h3 className={styles.title}>
                    <button
                      type="button"
                      className={styles.button}
                      aria-pressed={active}
                      aria-controls={`problem-log-${item.id}`}
                      onClick={() => setSelected(item.id)}
                    >
                      {item.title}
                    </button>
                  </h3>
                  <p className={styles.scenario} hidden={!active}>
                    {item.scenario}
                  </p>
                </div>
                <div id={`problem-log-${item.id}`} className={styles.log} hidden={!active}>
                  <p className={styles.tag}>{content.exampleLabel}</p>
                  <ol className={styles.timeline} aria-label={item.title}>
                    {item.log.map((entry) => (
                      <li
                        key={`${entry.time}-${entry.text}`}
                        className={cx(styles.entry, entry.gap && styles.gap)}
                      >
                        <span className={styles.time}>{entry.time}</span>
                        <span className={styles.text}>{entry.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
