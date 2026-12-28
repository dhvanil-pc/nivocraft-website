import Link from 'next/link';

import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { type BreadcrumbItem, breadcrumbJsonLd } from '@/lib/seo/json-ld';
import { cx } from '@/lib/utils/cx';

import styles from './Breadcrumbs.module.css';

export interface BreadcrumbsProps {
  /** Pages between home and here, ending with the current page. */
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}

/** Visible trail plus matching structured data, so the two can never disagree. */
export function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const trail = [{ name: 'Home', path: ROUTES.home }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={cx(styles.nav, tone === 'dark' && styles.dark)}>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <ol className={styles.list}>
        {trail.map((item, index) => (
          <li key={item.path}>
            {index === trail.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
