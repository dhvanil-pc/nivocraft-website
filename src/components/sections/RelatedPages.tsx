import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { type RelatedPagesContent } from '@/types/sections';

import styles from './RelatedPages.module.css';

/** Where to read on, as one row of links. */
export function RelatedPages({ content }: { content: RelatedPagesContent }) {
  return (
    <Section id="related" intro={content} tone="tint">
      <ul className={styles.list}>
        {content.items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={styles.link}>
              <Icon name={item.icon} size={24} className={styles.icon} />
              <span>
                <b className={styles.title}>{item.title}</b>
                <span className={styles.text}>{item.description}</span>
              </span>
              <ArrowRight aria-hidden="true" width={18} height={18} className={styles.arrow} />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
