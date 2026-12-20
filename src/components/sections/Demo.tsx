import { Info } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PRIMARY_CTA } from '@/content/cta';
import { type HomeContent } from '@/types/home';

import styles from './Demo.module.css';
import { DemoIcon } from './DemoIcons';
import { DemoPlayer } from './DemoPlayer';

export interface DemoProps {
  content: HomeContent['demo'];
}

/**
 * "Demo": the demo video beside the key features. No video exists yet, so the player is a blank
 * placeholder until `demo.video.src` is set. The button reuses the shared strategy-call booking
 * link; there is no separate form.
 */
export function Demo({ content }: DemoProps) {
  return (
    <section id="demo" className={styles.section} aria-labelledby="demo-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <Reveal className={styles.heading}>
            <SectionHeading
              id="demo-title"
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.description}
            />
          </Reveal>

          <Reveal variant="fade" delay={100} className={styles.preview}>
            <figure className={styles.figure}>
              <DemoPlayer content={content.video} />
              <figcaption className={styles.caption}>
                <Info aria-hidden="true" width={18} height={18} />
                {content.caption}
              </figcaption>
            </figure>
          </Reveal>

          <div className={styles.features}>
            <ul className={styles.list}>
              {content.features.map((feature, index) => (
                <Reveal
                  as="li"
                  key={feature.title}
                  delay={staggerDelay(index)}
                  className={styles.feature}
                >
                  <DemoIcon art={feature.art} />
                  <div>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureText}>{feature.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className={styles.cta}>
            <Button href={PRIMARY_CTA.href} arrow>
              {content.ctaLabel}
            </Button>
            <p>{content.ctaNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
