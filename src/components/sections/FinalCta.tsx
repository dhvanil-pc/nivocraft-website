import { Check } from 'lucide-react';

import { AutomationHub } from '@/components/sections/AutomationHub';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/utils/cx';
import { type FinalCtaContent } from '@/types/sections';

import styles from './FinalCta.module.css';

export interface FinalCtaProps {
  content: FinalCtaContent;
}

/** Closing call to action on the dark background, with or without the tools an automation connects. */
export function FinalCta({ content }: FinalCtaProps) {
  return (
    <section id="book-call" className={styles.section} aria-labelledby="final-cta-title">
      <div className={styles.container}>
        <div className={cx(styles.grid, !content.hub && styles.centered)}>
          <Reveal className={styles.copy}>
            <p className={styles.eyebrow}>{content.eyebrow}</p>
            <h2 id="final-cta-title" className={styles.title}>
              {content.headline.map((segment, index) =>
                segment.accent ? (
                  <span key={index} className={styles.accent}>
                    {segment.text}
                  </span>
                ) : (
                  <span key={index}>{segment.text}</span>
                ),
              )}
            </h2>
            <p className={styles.description}>{content.description}</p>
            <div className={styles.actions}>
              <Button href={content.cta.href} tone="dark" arrow>
                {content.cta.label}
              </Button>
            </div>
            <p className={styles.reassurance}>
              <Check aria-hidden="true" width={16} height={16} />
              {content.reassurance}
            </p>
          </Reveal>

          {content.hub && (
            <Reveal variant="fade" delay={150} className={styles.visual}>
              <AutomationHub hub={content.hub} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
