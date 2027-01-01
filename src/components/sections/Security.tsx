import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { cx } from '@/lib/utils/cx';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type SecurityContent } from '@/types/sections';

import styles from './Security.module.css';

export interface SecurityProps {
  content: SecurityContent;
  id?: string;
  /** Icon cards, or a stacked numbered list. */
  variant?: 'cards' | 'rows';
  tone?: 'dark' | 'light';
}

/** Commitments or limits: the statement, then a compact grid or numbered list of them. */
export function Security({
  content,
  id = 'data-security',
  variant = 'cards',
  tone = 'dark',
}: SecurityProps) {
  const rows = variant === 'rows';
  const List = rows ? 'ol' : 'ul';

  return (
    <section
      id={id}
      className={cx(styles.section, tone === 'light' && styles.light)}
      aria-labelledby="security-title"
    >
      <div className={styles.container}>
        <Reveal>
          <SectionHeading
            id="security-title"
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
            tone={tone}
            className={styles.heading}
          />
        </Reveal>

        <List className={cx(styles.list, rows && styles.rows)}>
          {content.items.map((item, index) => {
            return (
              <Reveal as="li" key={item.title} delay={staggerDelay(index)} className={styles.item}>
                {!rows && (
                  <span className={styles.iconBox} aria-hidden="true">
                    <Icon name={item.icon} size={24} strokeWidth={1.75} />
                  </span>
                )}
                <div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemText}>{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </List>
      </div>
    </section>
  );
}
