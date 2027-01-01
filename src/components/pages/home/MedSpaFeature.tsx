import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

import { TextLink } from '@/components/ui/TextLink';
import { type HomeMedSpaContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './MedSpaFeature.module.css';

export function MedSpaFeature({ content }: { content: HomeMedSpaContent }) {
  const { photo, scenario } = content;

  return (
    <section className={styles.section} aria-labelledby="med-spa-title">
      <div className={base.container}>
        <h2 id="med-spa-title" className={base.title}>
          {content.headline}
        </h2>
        <div className={styles.columns}>
          <div className={styles.media}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 480px, 100vw"
              className={styles.photo}
            />
          </div>
          <div className={styles.content}>
            <p className={styles.description}>{content.description}</p>
            <div className={styles.example}>
              <p className={styles.chip}>{scenario.label}</p>
              <p className={styles.time}>{scenario.time}</p>
              <p className={styles.quote}>{scenario.text}</p>
              <p className={styles.outcome}>
                <ArrowRight aria-hidden="true" width={20} height={20} />
                {scenario.outcome}
              </p>
            </div>
          </div>
        </div>
        <ul className={styles.capabilities}>
          {content.capabilities.map((capability) => (
            <li key={capability.title}>
              <h3 className={styles.capabilityTitle}>{capability.title}</h3>
              <p className={styles.capabilityText}>{capability.description}</p>
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          <p className={styles.website}>{content.websiteLine}</p>
          <TextLink href={content.link.href}>{content.link.label}</TextLink>
        </div>
      </div>
    </section>
  );
}
