import { ExampleSite } from '@/components/pages/website-development/ExampleSite';
import { Window } from '@/components/patterns/Window';
import { AI_AUTOMATION } from '@/content/services/ai-automation';
import { AI_CONSULTING } from '@/content/services/ai-consulting';
import { WEBSITE_DEVELOPMENT } from '@/content/services/website-development';
import { type ServiceSlug } from '@/config/routes';

import styles from './Services.module.css';

/** One small made-up example per service, cut from the example on that service's own page. */
export function ServiceArtifact({ slug }: { slug: ServiceSlug }) {
  if (slug === 'website-development') {
    return <ExampleSite site={WEBSITE_DEVELOPMENT.example} compact />;
  }

  if (slug === 'ai-automation') {
    const { disclosure, entries } = AI_AUTOMATION.log;
    return (
      <Window title={disclosure}>
        <ul className={styles.lines}>
          {entries.slice(0, 3).map((entry) => (
            <li key={entry.time}>
              <span className="mono">{entry.time}</span>
              {entry.outcome}
            </li>
          ))}
        </ul>
      </Window>
    );
  }

  const { label, title, sections } = AI_CONSULTING.sample;
  return (
    <Window title={label} tool={title}>
      <dl className={styles.lines}>
        {sections.slice(0, 3).map((section) => (
          <div key={section.heading}>
            <dt className="mono">{section.heading}</dt>
            <dd>{section.items[0]}</dd>
          </div>
        ))}
      </dl>
    </Window>
  );
}
