import Image from 'next/image';
import {
  ClipboardCheck,
  LifeBuoy,
  Mail,
  MessageSquareText,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HomeContent } from '@/types/home';

import styles from './About.module.css';

const ICONS: Record<string, LucideIcon> = {
  ClipboardCheck,
  LifeBuoy,
  MessageSquareText,
  Workflow,
};

export interface AboutProps {
  content: HomeContent['about'];
}

/** Decorative curves behind the section, echoing the closing section's glow. */
function Curves() {
  return (
    <svg
      className={styles.curves}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M-40 760C260 620 420 900 760 820S1240 560 1500 640" />
      <path d="M1100 -40C1180 160 1340 200 1500 180" />
    </svg>
  );
}

/** LinkedIn "in" mark. lucide-react no longer ships brand icons. */
function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452z" />
    </svg>
  );
}

/**
 * About NivoCraft on the dark background: the founder's portrait and direct contact links beside
 * a personal introduction and four reasons to choose NivoCraft.
 */
export function About({ content }: AboutProps) {
  const { founder } = content;

  return (
    <section id="about-nivocraft" className={styles.section} aria-labelledby="about-title">
      <Curves />
      <div className={styles.container}>
        <div className={styles.grid}>
          <Reveal variant="fade" className={styles.founder}>
            <figure className={styles.photoFigure}>
              <Image
                src={founder.photo.src}
                alt={founder.photo.isPlaceholder ? '' : founder.photo.alt}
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
                  <span className={styles.contactIcon} aria-hidden="true">
                    <Mail width={18} height={18} strokeWidth={1.75} />
                  </span>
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
                    <span className={styles.contactIcon} aria-hidden="true">
                      <LinkedInMark />
                    </span>
                    {founder.linkedin.label}
                    <span className={styles.srOnly}>(opens in a new tab)</span>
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
                tone="dark"
                className={styles.heading}
              />
            </Reveal>
            <Reveal delay={100}>
              <p className={styles.body}>{content.body}</p>
            </Reveal>

            <h3 className={styles.differencesTitle}>
              <span>
                {content.differencesTitle.map((segment) => (
                  <span key={segment.text} className={segment.accent ? styles.accent : undefined}>
                    {segment.text}
                  </span>
                ))}
              </span>
            </h3>
            <ul className={styles.differences}>
              {content.differences.map((item, index) => {
                const Icon = ICONS[item.icon];
                return (
                  <Reveal
                    as="li"
                    key={item.title}
                    delay={staggerDelay(index)}
                    className={styles.item}
                  >
                    <span className={styles.iconBox} aria-hidden="true">
                      {Icon && <Icon width={24} height={24} strokeWidth={1.75} />}
                    </span>
                    <span>
                      <strong className={styles.itemTitle}>{item.title}</strong>
                      <span className={styles.itemText}>{item.description}</span>
                    </span>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
