import Image from 'next/image';
import { Mail } from 'lucide-react';

import { type AboutPageContent, type Founder } from '@/types/sections';

import styles from './AboutSections.module.css';

/** The founder's portrait with direct contact links, beside the page title. */
export function AboutFounder({ founder }: { founder: Founder }) {
  return (
    <figure className={styles.founder}>
      <Image
        src={founder.photo.src}
        alt={founder.photo.alt}
        width={founder.photo.width}
        height={founder.photo.height}
        priority
        sizes="(min-width: 1024px) 420px, 100vw"
        className={styles.photo}
      />
      <figcaption className={styles.caption}>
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
      </figcaption>
    </figure>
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
