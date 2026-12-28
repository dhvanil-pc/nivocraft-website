import Image from 'next/image';
import { Check } from 'lucide-react';
import { type CSSProperties, type ReactNode } from 'react';

import { Button } from '@/components/ui/Button';
import { type HeroContent } from '@/types/sections';

import styles from './Hero.module.css';
import { HeroConversation } from './HeroConversation';

export interface HeroProps {
  content: HeroContent;
  breadcrumbs?: ReactNode;
}

/** Hero: headline, CTAs and photo with booking notification. */
export function Hero({ content, breadcrumbs }: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            {breadcrumbs}
            <p className={`${styles.eyebrow} enter-rise`}>{content.eyebrow}</p>
            <h1
              id="hero-title"
              className={`${styles.title} enter-rise`}
              style={{ '--enter-delay': '90ms' } as CSSProperties}
            >
              {content.headline.map((segment, index) =>
                segment.accent ? (
                  <span key={index} className={styles.accent}>
                    {segment.text}
                  </span>
                ) : (
                  <span key={index}>{segment.text}</span>
                ),
              )}
            </h1>
            <p
              className={`${styles.lead} enter-rise`}
              style={{ '--enter-delay': '180ms' } as CSSProperties}
            >
              {content.description}
            </p>
            <div
              className={`${styles.ctas} enter-rise`}
              style={{ '--enter-delay': '270ms' } as CSSProperties}
            >
              <Button href={content.primaryCta.href} arrow>
                {content.primaryCta.label}
              </Button>
              <Button href={content.secondaryCta.href} variant="outline">
                {content.secondaryCta.label}
              </Button>
            </div>
            <ul
              className={`${styles.assurances} enter-rise`}
              style={{ '--enter-delay': '340ms' } as CSSProperties}
            >
              {content.assurances.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" width={16} height={16} strokeWidth={2.5} />
                  {item}
                </li>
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
              priority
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
