import { ArrowRight } from 'lucide-react';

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
            <div className={styles.body}>
              <h3 className={styles.problem}>
                <span className={styles.icon}>
                  <Icon name={item.icon} size={20} />
                </span>
                {item.problem}
              </h3>
              <p className={styles.detail}>{item.detail}</p>
              <p className={styles.fix}>
                <span className={styles.fixLabel}>What we do</span>
                <span className={styles.fixText}>
                  <ArrowRight aria-hidden="true" width={18} height={18} strokeWidth={2.25} />
                  {item.fix}
                </span>
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
