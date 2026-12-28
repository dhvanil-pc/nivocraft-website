import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type UseCasesContent } from '@/types/sections';

import styles from './UseCases.module.css';

/** Everyday situations written as "when this happens, then this". */
export function UseCases({ content, tone }: { content: UseCasesContent; tone?: SectionTone }) {
  return (
    <Section id="use-cases" intro={content} tone={tone}>
      <div className={styles.grid}>
        {content.items.map((item) => (
          <Reveal key={item.title} className={styles.item}>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.when}>{item.when}</p>
            <p className={styles.then}>{item.then}</p>
            {item.link && <TextLink href={item.link.href}>{item.link.label}</TextLink>}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
