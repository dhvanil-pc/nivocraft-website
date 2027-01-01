import Image from 'next/image';

import { Ledger } from '@/components/patterns/Ledger';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { type AboutLedgerContent } from '@/types/pages/lane-c';
import { type Founder } from '@/types/sections';

import styles from './AboutSections.module.css';

/** The founder's portrait, for the page opening. */
export function FounderPortrait({ founder }: { founder: Founder }) {
  return (
    <figure className={styles.portrait}>
      <Image
        src={founder.photo.src}
        alt={founder.photo.alt}
        width={founder.photo.width}
        height={founder.photo.height}
        preload
        sizes="(min-width: 1024px) 416px, (min-width: 480px) 384px, 90vw"
        className={styles.photo}
      />
      <figcaption className={styles.caption}>
        <strong>{founder.name}</strong>
        <span className="mono">{founder.role}</span>
      </figcaption>
    </figure>
  );
}

/** Verified company facts in one row of hairline columns. */
export function CompanyFacts({ items }: { items: AboutLedgerContent['facts'] }) {
  return (
    <section className={styles.facts} aria-label="Company facts">
      <div className="container">
        <Ledger
          layout="columns"
          rows={items.map(({ term, value }) => ({ meta: term, title: value }))}
        />
      </div>
    </section>
  );
}

/** A first-person note and direct contact. */
export function FounderNote({
  founder,
  headline,
  letter,
}: {
  founder: Founder;
  headline: string;
  letter: AboutLedgerContent['letter'];
}) {
  return (
    <section className={styles.note} aria-labelledby="note-title">
      <div className="container">
        <SectionHeading id="note-title" headline={headline} className={styles.heading} />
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
    </section>
  );
}

/** How we work, numbered, on the page's night band. */
export function Principles({ content }: { content: AboutLedgerContent['principles'] }) {
  return (
    <Section id="principles" tone="night" labelledBy="principles-title">
      <SectionHeading
        id="principles-title"
        headline={content.headline}
        className={styles.heading}
      />
      <Ledger
        titleAs="h3"
        rows={content.items.map(({ title, description }, index) => ({
          meta: String(index + 1).padStart(2, '0'),
          title,
          detail: <p>{description}</p>,
        }))}
      />
    </Section>
  );
}

export function Story({ story }: { story: AboutLedgerContent['story'] }) {
  return (
    <Section labelledBy="story-title">
      <SectionHeading id="story-title" headline={story.headline} className={styles.heading} />
      <div className={styles.story}>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {story.link && <TextLink href={story.link.href}>{story.link.label}</TextLink>}
      </div>
    </Section>
  );
}
