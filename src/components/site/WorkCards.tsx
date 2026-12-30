import Link from 'next/link';

import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { cx } from '@/lib/utils/cx';

import { WebsiteArt } from './art';
import { LumenLog } from './LumenLog';
import styles from './WorkCards.module.css';

/** Published case studies as wide cards. Each one carries its honest label. */
export function WorkCards({ slugs }: { slugs?: string[] }) {
  const studies = getPublishedCaseStudies().filter((study) => !slugs || slugs.includes(study.slug));
  return (
    <ul className={styles.list}>
      {studies.map((study) => {
        const drawn = 'illustration' in study.featured;
        return (
          <li key={study.slug} className={cx(drawn ? 'tone-mint' : 'tone-blue', styles.card)}>
            <div className={styles.media}>{drawn ? <LumenLog /> : <WebsiteArt />}</div>
            <div className={styles.text}>
              <p className={styles.label}>
                {study.label}, {study.industry.toLowerCase()}
              </p>
              <h3 className={styles.title}>
                <Link href={ROUTES.caseStudy(study.slug)} className={styles.cover}>
                  {study.title}
                </Link>
              </h3>
              <p>{study.summary}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
