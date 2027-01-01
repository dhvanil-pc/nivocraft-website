import { Check } from 'lucide-react';

import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { type ProblemsContent } from '@/types/sections';

import styles from './Problems.module.css';

/** Problems an owner recognizes, each as a card: the problem first, then what we do about it. */
export function Problems({ content }: { content: ProblemsContent }) {
  return (
    <Section id="problems" intro={content} layout="split" className={styles.section}>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <Reveal as="li" key={item.problem} className={styles.item}>
            <span className={styles.icon}>
              <Icon name={item.icon} size={22} />
            </span>
            <div className={styles.body}>
              <h3 className={styles.problem}>{item.problem}</h3>
              <p className={styles.detail}>{item.detail}</p>
              <p className={styles.fix}>
                <span className={styles.fixLabel}>
                  <Check aria-hidden="true" width={16} height={16} strokeWidth={2.75} />
                  What we do
                </span>
                <span>{item.fix}</span>
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
