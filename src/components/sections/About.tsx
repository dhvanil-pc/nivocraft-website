import Image from 'next/image';

import { Headline } from '@/components/ui/Headline';
import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type AboutContent } from '@/types/sections';

import styles from './About.module.css';

export interface AboutProps {
  content: AboutContent;
}

/**
 * About NivoCraft: the founder's portrait and direct contact links beside a personal
 * introduction and the reasons to choose NivoCraft, as ruled rows.
 */
export function About({ content }: AboutProps) {
  const { founder } = content;

  return (
    <section id="about-nivocraft" className={styles.section} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <Reveal variant="fade" className={styles.founder}>
            <figure className={styles.photoFigure}>
              <Image
                src={founder.photo.src}
                alt={founder.photo.alt}
                width={founder.photo.width}
                height={founder.photo.height}
                sizes="(min-width: 1200px) 344px, (min-width: 1024px) 320px, (min-width: 640px) 200px, 132px"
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
            <Reveal>
              <SectionHeading
                id="about-title"
                eyebrow={content.eyebrow}
                headline={content.headline}
                className={styles.heading}
              />
            </Reveal>
            <Reveal delay={100}>
              <p className={styles.body}>{content.body}</p>
            </Reveal>

            <h3 className={styles.differencesTitle}>
              <Headline segments={content.differencesTitle} />
            </h3>
            <ul className={styles.differences}>
              {content.differences.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={staggerDelay(index)}
                  className={styles.item}
                >
                  <strong className={styles.itemTitle}>{item.title}</strong>
                  <span className={styles.itemText}>{item.description}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
