import { Check } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/utils/cx';
import { type HomeProjectContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ProjectFeature.module.css';
import { ProjectScreens } from './ProjectFeature.Screens';

/** The one published client project, on the page's single navy band. */
export function ProjectFeature({ content }: { content: HomeProjectContent }) {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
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
        <div className={styles.columns}>
          <div className={styles.story}>
            <h3 className={styles.heading}>{content.challengeLabel}</h3>
            <p className={styles.text}>{content.challenge}</p>
            <h3 className={styles.heading}>{content.builtLabel}</h3>
            <ul className={styles.built}>
              {content.built.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" width={20} height={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <ProjectScreens
            label={content.tabsLabel}
            tabs={content.tabs}
            enlargeLabel={content.enlargeLabel}
          />
        </div>
        <Button href={content.link.href} tone="dark" arrow className={styles.cta}>
          {content.link.label}
        </Button>
      </div>
    </section>
  );
}
