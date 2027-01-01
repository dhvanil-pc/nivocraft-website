import Image from 'next/image';

import { type AboutLedgerContent } from '@/types/pages/lane-c';
import { type Founder } from '@/types/sections';

import styles from './FounderLetter.module.css';

export interface FounderLetterProps {
  founder: Founder;
  letter: AboutLedgerContent['letter'];
  story: AboutLedgerContent['story'];
}

/** The founder's portrait beside a first-person note and direct contact, then why NivoCraft. */
export function FounderLetter({ founder, letter, story }: FounderLetterProps) {
  return (
    <div className={styles.section}>
      <div className={styles.container}>
        <figure className={styles.portrait}>
          <Image
            src={founder.photo.src}
            alt={founder.photo.alt}
            width={founder.photo.width}
            height={founder.photo.height}
            priority
            sizes="(min-width: 900px) 400px, 224px"
            className={styles.photo}
          />
          <figcaption className={styles.caption}>
            <strong>{founder.name}</strong>
            <span>{founder.role}</span>
          </figcaption>
        </figure>
        <div className={styles.letter}>
          {letter.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className={styles.contacts}>
            <a href={`mailto:${founder.email}`}>{founder.email}</a>
            {founder.linkedin && (
              <a href={founder.linkedin.href} target="_blank" rel="noopener noreferrer">
                {founder.linkedin.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </p>
        </div>
      </div>
      <section className={styles.story} aria-labelledby="story-title">
        <h2 id="story-title">{story.headline}</h2>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
    </div>
  );
}
