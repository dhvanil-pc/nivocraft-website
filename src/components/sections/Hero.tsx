import Image from 'next/image';
import { type CSSProperties, type ReactNode } from 'react';

import { Button } from '@/components/ui/Button';
import { Headline } from '@/components/ui/Headline';
import { TextLink } from '@/components/ui/TextLink';
import { type HeroContent } from '@/types/sections';

import styles from './Hero.module.css';
import { HeroConversation } from './HeroConversation';

export interface HeroProps {
  content: HeroContent;
  breadcrumbs?: ReactNode;
}

/** Med spa hero: headline, booking button and the front-desk photo with an example conversation. */
export function Hero({ content, breadcrumbs }: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.copy}>
            {breadcrumbs}
            <p className={`mono ${styles.eyebrow} enter-rise`}>{content.eyebrow}</p>
            <h1
              id="hero-title"
              className={`${styles.title} enter-rise`}
              style={{ '--enter-delay': '90ms' } as CSSProperties}
            >
              <Headline segments={content.headline} />
            </h1>
            <p
              className={`lead ${styles.lead} enter-rise`}
              style={{ '--enter-delay': '180ms' } as CSSProperties}
            >
              {content.description}
            </p>
            <div
              className={`${styles.ctas} enter-rise`}
              style={{ '--enter-delay': '270ms' } as CSSProperties}
            >
              <Button href={content.primaryCta.href} size="large" arrow>
                {content.primaryCta.label}
              </Button>
              <TextLink href={content.secondaryCta.href}>{content.secondaryCta.label}</TextLink>
            </div>
            <ul
              className={`mono ${styles.assurances} enter-rise`}
              style={{ '--enter-delay': '340ms' } as CSSProperties}
            >
              {content.assurances.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            className={`${styles.visual} enter-fade`}
            style={{ '--enter-delay': '150ms' } as CSSProperties}
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={content.image.width}
              height={content.image.height}
              preload
              sizes="(min-width: 1024px) 560px, 100vw"
              className={styles.photo}
            />
            <div
              className={`${styles.notification} enter-rise`}
              style={{ '--enter-delay': '450ms' } as CSSProperties}
            >
              <HeroConversation content={content.notification} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
