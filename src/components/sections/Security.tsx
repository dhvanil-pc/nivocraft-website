import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type SecurityContent } from '@/types/sections';

import styles from './Security.module.css';

export interface SecurityProps {
  content: SecurityContent;
  id?: string;
}

/** Commitments or limits on the stone background, as ruled rows under the heading. */
export function Security({ content, id = 'data-security' }: SecurityProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby="security-title">
      <div className={styles.container}>
        <Reveal>
          <SectionHeading
            id="security-title"
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
          />
        </Reveal>

        <ul className={styles.list}>
          {content.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={staggerDelay(index)} className={styles.item}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemText}>{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
