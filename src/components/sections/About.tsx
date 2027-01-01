import Image from 'next/image';

import { Ledger } from '@/components/patterns/Ledger';
import { Headline } from '@/components/ui/Headline';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type AboutContent } from '@/types/sections';

import styles from './About.module.css';

export interface AboutProps {
  content: AboutContent;
}

/**
 * About NivoCraft: heading and introduction first, then the founder's card with direct contact
 * links and the reasons to choose NivoCraft as ruled rows.
 */
export function About({ content }: AboutProps) {
  const { founder } = content;

  return (
    <Section id="about-nivocraft" labelledBy="about-title" className={styles.section}>
      <Reveal>
        <SectionHeading id="about-title" eyebrow={content.eyebrow} headline={content.headline} />
        <p className={`lead ${styles.body}`}>{content.body}</p>
      </Reveal>

      <div className={styles.grid}>
        <Reveal variant="fade" className={styles.founder}>
          <figure>
            <Image
              src={founder.photo.src}
              alt={founder.photo.alt}
              width={founder.photo.width}
              height={founder.photo.height}
              sizes="(min-width: 640px) 320px, 100vw"
              className={styles.photo}
            />
          </figure>
          <div className={styles.caption}>
            <strong>{founder.name}</strong>
            <span>{founder.role}</span>
            <span>{founder.company}</span>
          </div>
          <ul className={styles.contacts}>
            <li>
              <a className={styles.contact} href={`mailto:${founder.email}`}>
                {founder.email}
              </a>
            </li>
            {founder.linkedin && (
              <li>
                <a
                  className={styles.contact}
                  href={founder.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {founder.linkedin.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </Reveal>

        <div className={styles.copy}>
          <h3 className={styles.differencesTitle}>
            <Headline segments={content.differencesTitle} />
          </h3>
          <Ledger
            rows={content.differences.map((item) => ({
              title: item.title,
              detail: <p>{item.description}</p>,
              icon: <Icon name={item.icon} size={20} />,
            }))}
          />
        </div>
      </div>
    </Section>
  );
}
