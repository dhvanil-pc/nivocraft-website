import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type ProblemsContent } from '@/types/sections';

import styles from './Problems.module.css';

/** Situations an owner recognizes, what each one costs, and where to go for the fix. */
export function Problems({ content, tone }: { content: ProblemsContent; tone?: SectionTone }) {
  return (
    <Section id="challenges" intro={content} tone={tone}>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <Reveal as="li" key={item.problem} className={styles.row}>
            <h3 className={styles.problem}>{item.problem}</h3>
            <p className={styles.effect}>{item.effect}</p>
            <TextLink href={item.fix.href} className={styles.fix}>
              {item.fix.label}
            </TextLink>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
