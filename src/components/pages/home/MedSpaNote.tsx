import { TextLink } from '@/components/ui/TextLink';
import { type HomeMedSpaContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './MedSpaNote.module.css';

export function MedSpaNote({ content }: { content: HomeMedSpaContent }) {
  return (
    <section className={base.section} aria-labelledby="med-spa-note-title">
      <div className={base.container}>
        <h2 id="med-spa-note-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <ul className={styles.rows}>
          {content.situations.map((row) => (
            <li key={row.situation} className={styles.row}>
              <p className={styles.situation}>{row.situation}</p>
              <p className={styles.answer}>{row.answer}</p>
            </li>
          ))}
        </ul>
        <TextLink href={content.link.href}>{content.link.label}</TextLink>
      </div>
    </section>
  );
}
