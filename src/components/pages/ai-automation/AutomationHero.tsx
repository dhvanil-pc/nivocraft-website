import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Headline } from '@/components/ui/Headline';
import { type BreadcrumbItem } from '@/lib/seo/json-ld';
import { type AutomationLogContent } from '@/types/pages/services';
import { type PageHeroContent } from '@/types/sections';

import styles from './AutomationHero.module.css';

/** Navy opening: headline and booking, then one night of sample inquiries as a ruled log. */
export function AutomationHero({
  content,
  log,
  breadcrumbs,
}: {
  content: PageHeroContent;
  log: AutomationLogContent;
  breadcrumbs: BreadcrumbItem[];
}) {
  return (
    <section className={styles.hero} aria-labelledby="page-title">
      <div className={styles.container}>
        <Breadcrumbs items={breadcrumbs} tone="dark" />
        <h1 id="page-title" className={styles.title}>
          <Headline segments={content.headline} />
        </h1>
        <p className={styles.lead}>{content.description}</p>
        {content.primaryCta && (
          <div className={styles.actions}>
            <Button href={content.primaryCta.href} tone="dark" arrow>
              {content.primaryCta.label}
            </Button>
          </div>
        )}

        <div className={styles.log}>
          <div className={styles.logHead}>
            <h2 className={styles.logTitle}>{log.title}</h2>
            <p className={styles.disclosure}>{log.disclosure}</p>
          </div>
          <ol className={styles.entries}>
            {log.entries.map((entry) => (
              <li key={entry.time} className={styles.entry}>
                <span className={styles.time}>{entry.time}</span>
                <span className={styles.channel}>{entry.channel}</span>
                <span className={styles.asked}>{entry.asked}</span>
                <span className={styles.outcome}>{entry.outcome}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
