import Link from 'next/link';

import { Numeral } from '@/components/ui/Numeral';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { type ServicesIndexContent } from '@/types/pages/lane-c';

import { ServiceArtifact } from './ServiceArtifact';

import styles from './Services.module.css';

const FACTS = [
  ['receive', 'You receive'],
  ['yourTime', 'Your time'],
  ['afterwards', 'Afterwards'],
] as const;

/** The three services as numbered chapters, compared on the same points. */
export function ServiceChapters({ content }: { content: ServicesIndexContent['catalog'] }) {
  return (
    <Section id="service-list" tight labelledBy="service-list-title">
      <h2 id="service-list-title" className="visually-hidden">
        {content.label}
      </h2>
      {content.rows.map((row, index) => (
        <article
          key={row.slug}
          id={row.slug}
          className={styles.chapter}
          aria-labelledby={`${row.slug}-title`}
        >
          <div className={styles.top}>
            <div>
              <Numeral value={index + 1} />
              <h3 id={`${row.slug}-title`} className={styles.title}>
                {row.title}
              </h3>
              <p className={`lead ${styles.text}`}>{row.description}</p>
              <ul className={styles.offerings}>
                {getService(row.slug).offerings.map((offering) => (
                  <li key={offering.id}>
                    <Link href={ROUTES.service(row.slug, offering.id)}>{offering.name}</Link>
                  </li>
                ))}
              </ul>
              <TextLink href={ROUTES.service(row.slug)}>{`${row.title} in detail`}</TextLink>
            </div>
            <div className={styles.artifact}>
              <ServiceArtifact slug={row.slug} />
            </div>
          </div>
          <dl className={styles.facts} data-facts>
            {FACTS.map(([key, term]) => (
              <div key={key}>
                <dt className="mono">{term}</dt>
                <dd>{row[key]}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </Section>
  );
}
