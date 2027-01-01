import { MobileDetails } from '@/components/pages/services/MobileDetails';
import { MobileDetailsController } from '@/components/pages/services/MobileDetailsController';
import { Numeral } from '@/components/ui/Numeral';
import { Section } from '@/components/ui/Section';
import { cx } from '@/lib/utils/cx';
import { type AutomationPage } from '@/types/pages/services';

import { GroupNav } from './GroupNav';
import { OfferingArtifact } from './OfferingArtifact';

import styles from './OfferingChapters.module.css';

/** Offerings as numbered chapters, one per job. Offering ids are the menu anchors. */
export function OfferingChapters({ content }: { content: AutomationPage['offerings'] }) {
  return (
    <Section
      id="offerings"
      tight
      intro={{ headline: [{ text: content.headline }], description: content.description }}
    >
      <MobileDetailsController />
      <GroupNav
        label={content.navLabel}
        groups={content.groups.map(({ id, name }) => [id, name])}
      />

      {content.groups.map((group, index) => (
        <div key={group.id} id={group.id} className={styles.group}>
          <Numeral value={index + 1} />
          <h3 className={styles.groupName}>{group.name}</h3>
          <p className={`lead ${styles.groupIntro}`}>{group.intro}</p>
          {group.items.map((item, itemIndex) => {
            const panel = item.visual?.type === 'panel' ? item.visual.panel : undefined;
            const details = (
              <MobileDetails
                label="Example and what’s included"
                context={item.headline}
                first={index === 0 && itemIndex === 0}
                className={styles.details}
              >
                <p className={styles.example}>
                  <strong>For example:</strong> {item.example}
                </p>
                <ul className={styles.includes}>
                  {item.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </MobileDetails>
            );
            return (
              <article
                key={item.id}
                id={item.id}
                className={cx(styles.offering, panel ? styles.split : styles.pair)}
                aria-labelledby={`${item.id}-title`}
              >
                <div>
                  <h4 id={`${item.id}-title`} className={styles.name}>
                    {item.headline}
                  </h4>
                  <p>{item.description}</p>
                  {panel && details}
                </div>
                {panel ? <OfferingArtifact panel={panel} note={content.exampleNote} /> : details}
              </article>
            );
          })}
        </div>
      ))}
    </Section>
  );
}
