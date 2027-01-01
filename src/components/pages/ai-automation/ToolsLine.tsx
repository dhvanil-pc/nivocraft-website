import { TextLink } from '@/components/ui/TextLink';
import { type AutomationPage } from '@/types/pages/services';

import styles from './Bands.module.css';

/** Supported tools as one sentence, with the two most useful next pages. */
export function ToolsLine({ content }: { content: AutomationPage['tools'] }) {
  return (
    <section className={styles.tight} aria-labelledby="tools-title">
      <div className={styles.container}>
        <div className={styles.ruled}>
          <h2 id="tools-title" className={styles.smallTitle}>
            {content.headline}
          </h2>
          <p className={styles.sentence}>{content.sentence}</p>
          <ul className={styles.links}>
            {content.links.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
