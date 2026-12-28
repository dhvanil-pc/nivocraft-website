import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { cx } from '@/lib/utils/cx';
import { staggerDelay } from '@/lib/utils/stagger';
import { type JourneyContent } from '@/types/sections';

import styles from './Journey.module.css';

export interface JourneyProps {
  content: JourneyContent;
  id?: string;
  tone?: SectionTone;
}

/** One request followed from start to finish, as a timeline. */
export function Journey({ content, id = 'how-it-connects', tone = 'navy' }: JourneyProps) {
  return (
    <Section
      id={id}
      intro={content}
      tone={tone}
      className={cx(tone === 'navy' ? styles.dark : undefined)}
      aside={<p className={styles.disclosure}>{content.disclosure}</p>}
    >
      <ol className={styles.steps} data-count={content.steps.length}>
        {content.steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={staggerDelay(index)} className={styles.step}>
            <span className={styles.icon}>
              <Icon name={step.icon} size={22} />
            </span>
            <p className={styles.time}>{step.time}</p>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
