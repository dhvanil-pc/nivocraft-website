import Image from 'next/image';
import { Check, Mail } from 'lucide-react';

import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type AboutPageContent, type Founder } from '@/types/sections';

import styles from './AboutSections.module.css';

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

export function AboutStory({
  story,
  mission,
}: {
  story: AboutPageContent['story'];
  mission: AboutPageContent['mission'];
}) {
  return (
    <Section id="who-we-are" intro={{ headline: [{ text: story.title }] }} layout="split">
      <div className={styles.story}>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className={styles.mission}>
        <h2 className={styles.missionTitle}>{mission.title}</h2>
        <p className={styles.statement}>{mission.statement}</p>
      </div>
    </Section>
  );
}

export function AboutServices({ content }: { content: AboutPageContent['services'] }) {
  return (
    <Section id="what-we-do" intro={{ headline: [{ text: content.title }] }} tone="mint">
      <div className={styles.services}>
        {content.items.map((item) => (
          <div key={item.title} className={styles.service}>
            <h3 className={styles.itemTitle}>{item.title}</h3>
            <p className={styles.text}>{item.description}</p>
            <TextLink href={item.link.href}>{item.link.label}</TextLink>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function AboutProblems({ content }: { content: AboutPageContent['problems'] }) {
  return (
    <Section
      id="problems"
      intro={{ headline: [{ text: content.title }], description: content.description }}
      tone="navy"
      layout="split"
    >
      <ul className={styles.problems}>
        {content.items.map((item) => (
          <li key={item}>
            <Check aria-hidden="true" width={22} height={22} strokeWidth={2.25} />
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Pairs({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ul className={styles.pairs}>
      {items.map((item) => (
        <li key={item.title}>
          <h3 className={styles.itemTitle}>{item.title}</h3>
          <p className={styles.text}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function AboutWhy({ content }: { content: AboutPageContent['why'] }) {
  return (
    <Section id="why-nivocraft" intro={{ headline: [{ text: content.title }] }} tone="tint">
      <Pairs items={content.items} />
    </Section>
  );
}

export function AboutValues({ content }: { content: AboutPageContent['values'] }) {
  return (
    <Section id="values" intro={{ headline: [{ text: content.title }] }}>
      <ol className={styles.values}>
        {content.items.map((item) => (
          <li key={item.title}>
            <h3 className={styles.valueTitle}>{item.title}</h3>
            <p className={styles.text}>{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
