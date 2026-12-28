import Image from 'next/image';

import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type ChallengesContent } from '@/types/sections';

import { ChallengeList } from './ChallengeList';
import { ChallengeNote } from './ChallengeNote';
import styles from './Challenges.module.css';

export interface ChallengesProps {
  content: ChallengesContent;
}

/** Six operational gaps that cost bookings, with an example of an unanswered inquiry. */
export function Challenges({ content }: ChallengesProps) {
  return (
    <section id="challenges" className={styles.section} aria-labelledby="challenges-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <Reveal className={styles.heading}>
            <SectionHeading
              id="challenges-title"
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.subtitle}
              className={styles.headingInner}
            />
          </Reveal>

          <figure className={styles.shot}>
            <Reveal variant="fade">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                width={content.image.width}
                height={content.image.height}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={styles.image}
                style={content.image.focus ? { objectPosition: content.image.focus } : undefined}
              />
            </Reveal>
            <Reveal variant="rise" delay={150} className={styles.noteWrap}>
              <ChallengeNote content={content.note} />
            </Reveal>
          </figure>

          <div className={styles.challenges}>
            <ChallengeList items={content.items} toggle={content.toggle} />
          </div>
        </div>
      </div>
    </section>
  );
}
