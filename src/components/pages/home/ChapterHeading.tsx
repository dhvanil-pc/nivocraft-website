import { Numeral } from '@/components/ui/Numeral';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeChapter } from '@/types/pages/home';

import styles from './ChapterHeading.module.css';

/** Numeral, title, summary and the link to the service page, stacked. */
export function ChapterHeading({ id, chapter }: { id: string; chapter: HomeChapter }) {
  return (
    <div className={styles.chapter}>
      <Numeral value={Number(chapter.chapter)} className={styles.numeral} />
      <SectionHeading id={id} headline={chapter.title} lead={chapter.summary} />
      <TextLink href={chapter.link.href} className={styles.link}>
        {chapter.link.label}
      </TextLink>
    </div>
  );
}
