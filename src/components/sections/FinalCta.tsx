import { Button } from '@/components/ui/Button';
import { Headline } from '@/components/ui/Headline';
import { Reveal } from '@/components/ui/Reveal';
import { BUSINESS } from '@/config/business';
import { type FinalCtaContent } from '@/types/sections';

import styles from './FinalCta.module.css';

export interface FinalCtaProps {
  content: FinalCtaContent;
}

/** Closing night panel: one heading, one button, email as the fallback. */
export function FinalCta({ content }: FinalCtaProps) {
  return (
    <section id="book-call" className={styles.section} aria-labelledby="final-cta-title">
      <div className="container">
        <Reveal className={`on-night ${styles.panel}`}>
          <h2 id="final-cta-title" className={styles.title}>
            <Headline segments={content.headline} />
          </h2>
          <p className={`lead ${styles.description}`}>{content.description}</p>
          <div className={styles.actions}>
            <Button href={content.cta.href} size="large" arrow>
              {content.cta.label}
            </Button>
            <p>
              Or email{' '}
              <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
                {BUSINESS.email}
              </a>
            </p>
          </div>
          <p className={styles.reassurance}>{content.reassurance}</p>
          {content.hub && <p className={styles.tools}>{content.hub.description}</p>}
        </Reveal>
      </div>
    </section>
  );
}
