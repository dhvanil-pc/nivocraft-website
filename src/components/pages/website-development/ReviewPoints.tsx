import { TextLink } from '@/components/ui/TextLink';
import { type WebsitePage } from '@/types/pages/services';

import styles from './Website.module.css';

/** What the owner signs off, then the tools behind the build in one line. */
export function ReviewPoints({ content }: { content: WebsitePage['review'] }) {
  return (
    <section className={styles.stone} aria-labelledby="review-title">
      <div className={styles.container}>
        <h2 id="review-title" className={styles.title}>
          {content.headline}
        </h2>
        <ul className={styles.review}>
          {content.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles.stack}>{content.stack}</p>
        <TextLink href={content.link.href}>{content.link.label}</TextLink>
      </div>
    </section>
  );
}
