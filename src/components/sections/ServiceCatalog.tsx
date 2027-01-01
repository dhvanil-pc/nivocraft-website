import Link from 'next/link';

import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { type ServicesIndexContent } from '@/types/pages/lane-c';

import styles from './ServiceCatalog.module.css';

const FACTS = [
  ['startIf', 'Start here if'],
  ['receive', 'You receive'],
  ['yourTime', 'Your time'],
  ['afterwards', 'Afterwards'],
] as const;

/** Every service as a full-width ruled row: when to choose it and every offering in it. */
export function ServiceCatalog({ content }: { content: ServicesIndexContent['catalog'] }) {
  return (
    <div id="service-list" className={styles.catalog}>
      <div className={styles.container}>
        {content.rows.map((row) => (
          <section
            key={row.slug}
            id={row.slug}
            className={styles.row}
            aria-labelledby={`${row.slug}-title`}
          >
            <h2 id={`${row.slug}-title`} className={styles.title}>
              {row.title}
            </h2>
            <p className={styles.text}>{row.description}</p>
            <dl className={styles.facts}>
              {FACTS.map(([key, term]) => (
                <div key={key}>
                  <dt>{term}</dt>
                  <dd>{row[key]}</dd>
                </div>
              ))}
            </dl>
            <ul className={styles.offerings}>
              {getService(row.slug).offerings.map((offering) => (
                <li key={offering.id}>
                  <Link href={ROUTES.service(row.slug, offering.id)}>{offering.name}</Link>
                </li>
              ))}
            </ul>
            <TextLink href={ROUTES.service(row.slug)}>{`${row.title} in detail`}</TextLink>
          </section>
        ))}
        <p className={styles.combine}>{content.combine}</p>
      </div>
    </div>
  );
}
