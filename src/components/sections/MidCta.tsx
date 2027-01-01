import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { type MidCtaContent } from '@/types/sections';

import styles from './MidCta.module.css';

export interface MidCtaProps {
  content: MidCtaContent;
}

/** A quiet call to action under one rule, part way down the page. */
export function MidCta({ content }: MidCtaProps) {
  return (
    <Section id="book-call-mid" labelledBy="mid-cta-title" tight>
      <Reveal className={styles.panel}>
        <h2 id="mid-cta-title" className={styles.title}>
          {content.title} {content.highlight}
        </h2>
        <p className={styles.text}>{content.description}</p>
        <div className={styles.action}>
          <Button href={content.cta.href} variant="secondary" arrow>
            {content.cta.label}
          </Button>
          <p className={styles.note}>{content.note}</p>
        </div>
      </Reveal>
    </Section>
  );
}
