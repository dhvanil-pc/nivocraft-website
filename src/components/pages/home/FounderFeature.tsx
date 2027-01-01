import { Mail } from 'lucide-react';
import Image from 'next/image';

import { TextLink } from '@/components/ui/TextLink';
import { type HomeFounderContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './FounderFeature.module.css';

export function FounderFeature({ content }: { content: HomeFounderContent }) {
  const { photo } = content;

  return (
    <section className={styles.section} aria-labelledby="founder-title">
      <div className={base.container}>
        <h2 id="founder-title" className={base.title}>
          {content.headline}
        </h2>
        <div className={styles.columns}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 768px) 300px, 160px"
            className={styles.photo}
          />
          <div className={styles.content}>
            <h3 className={styles.name}>{content.name}</h3>
            <p className={styles.role}>{content.role}</p>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
            <dl className={styles.facts}>
              {content.facts.map((fact) => (
                <div key={fact.term}>
                  <dt>{fact.term}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.links}>
              <TextLink href={content.link.href}>{content.link.label}</TextLink>
              <a className={styles.email} href={`mailto:${content.email}`}>
                <Mail aria-hidden="true" width={18} height={18} />
                {content.emailLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
