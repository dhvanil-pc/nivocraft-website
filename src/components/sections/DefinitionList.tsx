import { Section, type SectionTone } from '@/components/ui/Section';
import { type SectionIntro } from '@/types/sections';

import styles from './DefinitionList.module.css';

export interface DefinitionListProps {
  content: SectionIntro & { items: { title: string; description: string }[] };
  id: string;
  tone?: SectionTone;
}

/** Heading on the left, plain statements on the right. */
export function DefinitionList({ content, id, tone }: DefinitionListProps) {
  return (
    <Section id={id} intro={content} tone={tone} layout="split">
      <ul className={styles.list}>
        {content.items.map((item) => (
          <li key={item.title} className={styles.item}>
            <h3 className={styles.term}>{item.title}</h3>
            <p className={styles.text}>{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
