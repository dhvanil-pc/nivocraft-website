import { Section } from '@/components/ui/Section';
import { type HomeConsultingContent } from '@/types/pages/home';

import { ChapterHeading } from './ChapterHeading';

import styles from './ConsultingChapter.module.css';

/** Chapter 03: a sample of the written review, and what comes with it. */
export function ConsultingChapter({ content }: { content: HomeConsultingContent }) {
  const { sample } = content;
  return (
    <Section labelledBy="consulting-title">
      <ChapterHeading id="consulting-title" chapter={content} />
      <div className={styles.layout}>
        <article className={styles.document}>
          <p className={`mono ${styles.label}`}>{sample.label}</p>
          <h3 className={styles.title}>{sample.title}</h3>
          <ul className={styles.rows}>
            {sample.rows.map((row) => (
              <li key={row.area}>
                <span className={styles.area}>{row.area}</span>
                <span className={`mono ${styles.verdict}`}>{row.verdict}</span>
                <span className={styles.note}>{row.note}</span>
              </li>
            ))}
          </ul>
        </article>
        <div>
          <h3 className={styles.receiveTitle}>{content.receiveHeading}</h3>
          <ul className={styles.receive}>
            {content.receive.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
