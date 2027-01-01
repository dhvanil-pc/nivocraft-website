import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { type MidCtaContent } from '@/types/sections';

import styles from './MidCta.module.css';

export interface MidCtaProps {
  content: MidCtaContent;
}

/** A call to action between two rules, part way down the page. */
export function MidCta({ content }: MidCtaProps) {
  return (
    <section id="book-call-mid" className={styles.section} aria-labelledby="mid-cta-title">
      <div className={styles.container}>
        <Reveal className={styles.panel}>
          <div className={styles.copy}>
            <h2 id="mid-cta-title" className={styles.title}>
              {content.title} {content.highlight}
            </h2>
            <p className={styles.text}>{content.description}</p>
          </div>
          <div className={styles.action}>
            <Button href={content.cta.href} arrow>
              {content.cta.label}
            </Button>
            <p className={styles.note}>{content.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
