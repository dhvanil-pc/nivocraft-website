import { Check } from 'lucide-react';

import { Icon } from '@/components/ui/Icon';
import { type HomeWhyContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './WhyNivoCraft.module.css';

/** Four working habits beside the checklist of what a client keeps. */
export function WhyNivoCraft({ content }: { content: HomeWhyContent }) {
  const { handover } = content;

  return (
    <section className={styles.section} aria-labelledby="why-title">
      <div className={base.container}>
        <h2 id="why-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <div className={styles.columns}>
          <ul className={styles.reasons}>
            {content.items.map((item) => (
              <li key={item.title}>
                <span className={styles.icon}>
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.text}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.document}>
            <h3 className={styles.documentTitle}>{handover.title}</h3>
            <ul className={styles.checklist}>
              {handover.items.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" width={20} height={20} />
                  {item}
                </li>
              ))}
            </ul>
            <p className={styles.note}>{handover.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
