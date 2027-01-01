import Image from 'next/image';

import { type HomeFounderContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './FounderNote.module.css';

/** The founder's portrait and a short first-person note. */
export function FounderNote({ content }: { content: HomeFounderContent }) {
  const { founder } = content;

  return (
    <section className={base.section} aria-labelledby="founder-note-title">
      <div className={base.container}>
        <div className={styles.note}>
          <h2 id="founder-note-title" className={styles.title}>
            {content.headline}
          </h2>
          <Image
            src={founder.photo.src}
            alt={founder.photo.alt}
            width={founder.photo.width}
            height={founder.photo.height}
            sizes="(min-width: 768px) 320px, 160px"
            className={styles.photo}
          />
          <div className={styles.letter}>
            {content.letter.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className={styles.signature}>
              <strong>{founder.name}</strong>
              <span>
                {founder.role}, {founder.company}
              </span>
              <a href={`mailto:${founder.email}`}>{founder.email}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
