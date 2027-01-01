import { OfferingVisual } from '@/components/visuals/Previews';
import { type AutomationPage } from '@/types/pages/services';
import { type OfferingVisualContent } from '@/types/sections';
import { cx } from '@/lib/utils/cx';

import { GroupNav } from './GroupNav';
import styles from './OfferingExplorer.module.css';

/** Every offering as a ruled row, grouped by the job it does. Row ids are the menu anchors. */
export function OfferingExplorer({ content }: { content: AutomationPage['offerings'] }) {
  return (
    <section id="offerings" className={styles.section} aria-labelledby="offerings-title">
      <div className={styles.container}>
        <h2 id="offerings-title" className={styles.title}>
          {content.headline}
        </h2>
        <p className={styles.description}>{content.description}</p>
        <GroupNav
          label={content.navLabel}
          groups={content.groups.map(({ id, name }) => [id, name])}
        />

        {content.groups.map((group) => (
          <div key={group.id} id={group.id} className={styles.group}>
            <h3 className={styles.groupName}>{group.name}</h3>
            <p className={styles.groupIntro}>{group.intro}</p>
            {group.items.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className={cx(styles.row, item.visual && styles.hasPanel)}
                aria-labelledby={`${item.id}-title`}
              >
                <h4 id={`${item.id}-title`} className={styles.name}>
                  {item.headline}
                </h4>
                <div className={styles.copy}>
                  <p>{item.description}</p>
                  <p className={styles.example}>
                    <strong>For example:</strong> {item.example}
                  </p>
                  {/* Open list on wide screens, a native disclosure on phones. CSS shows one. */}
                  <div className={styles.listed}>
                    <Includes items={item.includes} />
                  </div>
                  <details className={styles.disclosure}>
                    <summary>What’s included</summary>
                    <Includes items={item.includes} />
                  </details>
                </div>
                {item.visual && (
                  <figure className={styles.panel}>
                    <Example visual={item.visual} />
                    <figcaption>{content.exampleNote}</figcaption>
                  </figure>
                )}
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Includes({ items }: { items: string[] }) {
  return (
    <ul className={styles.includes}>
      {items.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

/** Sequences are drawn as a ruled log here; other examples reuse the shared panels. */
function Example({ visual }: { visual: OfferingVisualContent }) {
  if (visual.type !== 'flow') return <OfferingVisual visual={visual} />;
  return (
    <div className={styles.sequence}>
      <p>
        <strong>{visual.title}</strong>
      </p>
      <ol>
        {visual.steps.map((step) => (
          <li key={step.title}>
            <b>{step.title}</b>
            {step.detail}
          </li>
        ))}
      </ol>
    </div>
  );
}
