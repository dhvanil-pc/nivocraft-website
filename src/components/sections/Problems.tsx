import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { type CtaContent } from '@/types/content';
import { type ProblemsContent } from '@/types/sections';

import styles from './Problems.module.css';

export interface ProblemsProps {
  content: ProblemsContent;
  /** Booking button after the list. */
  cta?: CtaContent;
}

/** Situations an owner recognizes, each in a row beside what we do about it. */
export function Problems({ content, cta }: ProblemsProps) {
  return (
    <Section id="problems" intro={content} className={styles.section}>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <Reveal as="li" key={item.problem} className={styles.item}>
            <div>
              <h3 className={styles.problem}>{item.problem}</h3>
              <p className={styles.detail}>{item.detail}</p>
            </div>
            <div className={styles.fix}>
              <p className={styles.label}>What we do</p>
              <p>{item.fix}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      {cta && (
        <div className={styles.cta}>
          <Button href={cta.href} arrow>
            {cta.label}
          </Button>
        </div>
      )}
    </Section>
  );
}
