import { ArrowDown } from 'lucide-react';

import { type ServiceRow } from '@/types/pages/lane-c';

import styles from './ServiceAnchors.module.css';

/** The page's index: one large ruled link to each service row below. */
export function ServiceAnchors({ label, rows }: { label: string; rows: ServiceRow[] }) {
  return (
    <nav aria-label={label} className={styles.index}>
      <ul className={styles.list}>
        {rows.map(({ slug, title }) => (
          <li key={slug}>
            <a href={`#${slug}`} className={styles.link}>
              {title}
              <ArrowDown aria-hidden="true" width={24} height={24} strokeWidth={1.75} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
