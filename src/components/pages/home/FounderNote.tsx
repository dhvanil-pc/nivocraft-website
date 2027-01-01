import Image from 'next/image';

import { TextLink } from '@/components/ui/TextLink';
import { type HomeFounderContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './FounderNote.module.css';

/** A small portrait and two sentences; the full story is on About. */
export function FounderNote({ content }: { content: HomeFounderContent }) {
  return (
    <section className={base.section} aria-labelledby="founder-note-title">
      <div className={base.container}>
        <div className={styles.note}>
          <h2 id="founder-note-title" className={styles.title}>
            {content.headline}
          </h2>
          <Image
            src={content.photo.src}
            alt={content.photo.alt}
            width={content.photo.width}
            height={content.photo.height}
            sizes="120px"
            className={styles.photo}
          />
          <div>
            <p className={styles.text}>{content.note}</p>
            <TextLink href={content.link.href}>{content.link.label}</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
