import { ClipboardCheck, ShieldCheck, UserCheck, type LucideIcon } from 'lucide-react';

import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HomeContent } from '@/types/home';

import styles from './Security.module.css';

const ICONS: Record<string, LucideIcon> = { ShieldCheck, ClipboardCheck, UserCheck };

export interface SecurityProps {
  content: HomeContent['security'];
}

/** Three trust commitments beside a short statement of who is in control. */
export function Security({ content }: SecurityProps) {
  return (
    <section id="data-security" className={styles.section} aria-labelledby="security-title">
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
            const Icon = ICONS[item.icon];
            return (
              <Reveal as="li" key={item.title} delay={staggerDelay(index)} className={styles.item}>
                <span className={styles.iconBox} aria-hidden="true">
                  {Icon && <Icon width={28} height={28} strokeWidth={1.75} />}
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
