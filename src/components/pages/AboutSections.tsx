import Image from 'next/image';
import { Mail } from 'lucide-react';

import { type AboutPageContent, type Founder } from '@/types/sections';

import styles from './AboutSections.module.css';

/** Beside the page title: who leads the project, with portrait and direct contact links. */
export function AboutFounder({
  founder,
  content,
}: {
  founder: Founder;
  content: AboutPageContent['founder'];
}) {
  return (
    <section id="founder" className={styles.founder} aria-labelledby="founder-title">
      <div className={styles.person}>
        <Image
          src={founder.photo.src}
          alt={founder.photo.alt}
          width={founder.photo.width}
          height={founder.photo.height}
          priority
          sizes="(min-width: 640px) 160px, 112px"
          className={styles.photo}
        />
        <div className={styles.caption}>
          <span>
            <strong>{founder.name}</strong>
            <br />
            {founder.role}
          </span>
          <span className={styles.contacts}>
            <a href={`mailto:${founder.email}`}>
              <Mail aria-hidden="true" width={18} height={18} strokeWidth={1.75} />
              {founder.email}
            </a>
            {founder.linkedin && (
              <a href={founder.linkedin.href} target="_blank" rel="noopener noreferrer">
                {founder.linkedin.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </span>
        </div>
      </div>
      <p className={styles.eyebrow}>{content.eyebrow}</p>
      <h2 id="founder-title" className={styles.title}>
        {content.headline.map(({ text }) => text).join('')}
      </h2>
      {content.paragraphs.map((paragraph) => (
        <p key={paragraph} className={styles.text}>
          {paragraph}
        </p>
      ))}
    </section>
  );
}

/** Company facts in one strip. */
export function AboutFacts({ items }: { items: AboutPageContent['facts'] }) {
  return (
    <section className={styles.facts} aria-label="Company facts">
      <dl className={styles.factList}>
        {items.map(({ term, value }) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
