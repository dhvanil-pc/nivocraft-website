import { type WebsitePageContent } from '@/types/sections';

import styles from './TechStack.module.css';

/** Short, low-key note on the tools behind a website build. */
export function TechStack({ content }: { content: WebsitePageContent['stack'] }) {
  return (
    <section className={styles.section} aria-labelledby="stack-title">
      <div className={styles.container}>
        <div className={styles.panel}>
          <div>
            <h2 id="stack-title" className={styles.title}>
              {content.title}
            </h2>
            <p className={styles.text}>{content.description}</p>
          </div>
          <dl className={styles.list}>
            {content.items.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.why}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
