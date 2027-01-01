import { TextLink } from '@/components/ui/TextLink';
import { cx } from '@/lib/utils/cx';
import { type HomeProjectContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ProjectFeature.module.css';
import { Screen } from './Screen';

/** The one published client project, on the page's single navy band. */
export function ProjectFeature({ content }: { content: HomeProjectContent }) {
  return (
    <section id="work" className={cx(base.section, styles.section)} aria-labelledby="work-title">
      <div className={base.container}>
        <p className={styles.label}>{content.label}</p>
        <h2 id="work-title" className={cx(base.title, styles.title)}>
          {content.headline}
        </h2>
        <p className={cx(base.lead, styles.lead)}>{content.description}</p>
        <dl className={styles.facts}>
          {content.facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.screens}>
          {content.screenshots.map((shot) => (
            <figure key={shot.src} className={styles.figure}>
              <h3 className={styles.heading}>{shot.heading}</h3>
              <Screen shot={shot} width="(min-width: 1200px) 1300px, 115vw" />
              <figcaption className={styles.caption}>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        <TextLink href={content.link.href} tone="dark">
          {content.link.label}
        </TextLink>
      </div>
    </section>
  );
}
