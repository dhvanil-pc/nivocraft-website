import { type WebsitePage } from '@/types/pages/services';
import { cx } from '@/lib/utils/cx';

import styles from './Website.module.css';

/** Every website offering as a ruled row under Build, Improve or Maintain. */
export function BuildLedger({ content }: { content: WebsitePage['offerings'] }) {
  return (
    <section id="offerings" className={styles.section} aria-labelledby="offerings-title">
      <div className={styles.container}>
        <h2 id="offerings-title" className={styles.title}>
          {content.headline}
        </h2>
        <p className={styles.lead}>{content.description}</p>

        {content.groups.map((group) => (
          <div key={group.id} id={group.id} className={styles.group}>
            <h3 className={styles.groupName}>{group.name}</h3>
            <p className={styles.groupIntro}>{group.intro}</p>
            {group.items.map((item) => {
              const featured = content.featured.includes(item.id);
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className={cx(styles.row, featured && styles.featured)}
                  aria-labelledby={`${item.id}-title`}
                >
                  <h4 id={`${item.id}-title`} className={styles.name}>
                    {item.headline}
                  </h4>
                  <div className={styles.copy}>
                    <p>{item.description}</p>
                    {featured ? (
                      <>
                        <p className={styles.example}>
                          <strong>For example:</strong> {item.example}
                        </p>
                        <ul className={styles.includes}>
                          {item.includes.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <ul className={styles.includes}>
                        {item.includes.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
