import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type FeatureListContent } from '@/types/sections';

import styles from './FeatureList.module.css';

export interface FeatureListProps {
  content: FeatureListContent;
  id: string;
  tone?: SectionTone;
}

/** Icon list in open columns, without boxes. */
export function FeatureList({ content, id, tone }: FeatureListProps) {
  return (
    <Section id={id} intro={content} tone={tone}>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <Reveal as="li" key={item.title} className={styles.item}>
            <span className={styles.icon}>
              <Icon name={item.icon} size={24} />
            </span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.description}</p>
          </Reveal>
        ))}
      </ul>
      {content.link && (
        <p className={styles.more}>
          <TextLink href={content.link.href}>{content.link.label}</TextLink>
        </p>
      )}
    </Section>
  );
}
