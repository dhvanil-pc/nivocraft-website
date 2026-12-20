import { CalendarPlus } from 'lucide-react';

import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { type HomeContent } from '@/types/home';

import styles from './MidCta.module.css';

export interface MidCtaProps {
  content: HomeContent['midCta'];
}

/** Closing call to action between the security and how-it-works sections. */
export function MidCta({ content }: MidCtaProps) {
  return (
    <section id="book-call-mid" className={styles.section} aria-labelledby="mid-cta-title">
      <div className={styles.container}>
        <Reveal className={styles.panel}>
          <span className={styles.icon} aria-hidden="true">
            <CalendarPlus width={28} height={28} strokeWidth={1.75} />
          </span>
          <div className={styles.copy}>
            <h2 id="mid-cta-title" className={styles.title}>
              {content.title} <span className={styles.highlight}>{content.highlight}</span>
            </h2>
            <p className={styles.text}>{content.description}</p>
          </div>
          <div className={styles.action}>
            <Button href={content.cta.href} tone="dark" arrow>
              {content.cta.label}
            </Button>
            <p className={styles.note}>{content.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
