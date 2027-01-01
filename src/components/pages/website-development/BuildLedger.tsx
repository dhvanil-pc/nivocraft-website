import { MobileDetails } from '@/components/pages/services/MobileDetails';
import { MobileDetailsController } from '@/components/pages/services/MobileDetailsController';
import { Ledger } from '@/components/patterns/Ledger';
import { Section } from '@/components/ui/Section';
import { type LedgerOffering, type WebsitePage } from '@/types/pages/services';

import styles from './Website.module.css';

/** Every website offering as a hairline row under Build, Improve or Maintain. */
export function BuildLedger({ content }: { content: WebsitePage['offerings'] }) {
  return (
    <Section
      id="offerings"
      tight
      intro={{ headline: [{ text: content.headline }], description: content.description }}
    >
      <MobileDetailsController />
      {content.groups.map((group, groupIndex) => (
        <div key={group.id} id={group.id} className={styles.group}>
          <h3 className={styles.groupName}>{group.name}</h3>
          <p className={styles.groupIntro}>{group.intro}</p>
          <Ledger
            titleAs="h4"
            rows={group.items.map((item, itemIndex) => ({
              id: item.id,
              title: item.headline,
              detail: (
                <Detail
                  item={item}
                  featured={content.featured.includes(item.id)}
                  first={groupIndex === 0 && itemIndex === 0}
                />
              ),
            }))}
          />
        </div>
      ))}
    </Section>
  );
}

function Detail({
  item,
  featured,
  first,
}: {
  item: LedgerOffering;
  featured: boolean;
  first: boolean;
}) {
  return (
    <>
      <p>{item.description}</p>
      <MobileDetails
        label={featured ? 'Example and what’s included' : 'What’s included'}
        context={item.headline}
        first={first}
      >
        {featured && (
          <p className={styles.example}>
            <strong>For example:</strong> {item.example}
          </p>
        )}
        <ul className={styles.includes}>
          {item.includes.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </MobileDetails>
    </>
  );
}
