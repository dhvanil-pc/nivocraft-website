import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Headline } from '@/components/ui/Headline';
import { TextLink } from '@/components/ui/TextLink';
import { type BreadcrumbItem } from '@/lib/seo/json-ld';
import { type WebsitePage } from '@/types/pages/services';

import { SiteAdminSwitch } from './SiteAdminSwitch';
import styles from './Website.module.css';

/** Opening copy, then both sides of a client site and what the project was. */
export function WebsiteHero({
  content,
  views,
  project,
  breadcrumbs,
}: {
  content: WebsitePage['hero'];
  views: WebsitePage['views'];
  project: WebsitePage['project'];
  breadcrumbs: BreadcrumbItem[];
}) {
  return (
    <section className={styles.hero} aria-labelledby="page-title">
      <div className={styles.container}>
        <Breadcrumbs items={breadcrumbs} />
        <h1 id="page-title" className={styles.heroTitle}>
          <Headline segments={content.headline} />
        </h1>
        <p className={styles.lead}>{content.description}</p>
        {content.primaryCta && (
          <div className={styles.actions}>
            <Button href={content.primaryCta.href} arrow>
              {content.primaryCta.label}
            </Button>
          </div>
        )}

        <div className={styles.views}>
          <SiteAdminSwitch label={views.label} views={views.items} />
        </div>

        <div className={styles.project}>
          <p className={styles.label}>{project.label}</p>
          <h2 className={styles.projectTitle}>{project.headline}</h2>
          <p className={styles.projectText}>{project.description}</p>
          <TextLink href={project.link.href}>{project.link.label}</TextLink>
        </div>
      </div>
    </section>
  );
}
