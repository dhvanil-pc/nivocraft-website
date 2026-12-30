import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type SecurityContent } from '@/types/sections';

import styles from './Security.module.css';

export interface SecurityProps {
  content: SecurityContent;
  id?: string;
}

/** Commitments or limits on the dark background, beside a short statement of what they add up to. */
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
            tone="dark"
            className={styles.heading}
          />
        </Reveal>

        <ul className={styles.list}>
          {content.items.map((item, index) => {
            return (
              <Reveal as="li" key={item.title} delay={staggerDelay(index)} className={styles.item}>
                <span className={styles.iconBox} aria-hidden="true">
                  <Icon name={item.icon} size={28} strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemText}>{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
