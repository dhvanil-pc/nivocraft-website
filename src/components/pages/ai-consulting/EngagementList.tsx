import { MobileDetails } from '@/components/pages/services/MobileDetails';
import { MobileDetailsController } from '@/components/pages/services/MobileDetailsController';
import { Ledger } from '@/components/patterns/Ledger';
import { Section } from '@/components/ui/Section';
import { type ConsultingContent } from '@/types/pages/lane-c';

import styles from './Consulting.module.css';

const FACTS = [
  ['chooseWhen', 'Choose this when'],
  ['receive', 'You receive'],
  ['scope', 'Scope'],
] as const;

/** The ways to hire us for advice, one hairline row each. */
export function EngagementList({ content }: { content: ConsultingContent['engagements'] }) {
  return (
    <Section
      id="engagements"
      tight
      intro={{ headline: [{ text: content.headline }], description: content.description }}
    >
      <MobileDetailsController />
      <Ledger
        titleAs="h3"
        rows={content.items.map((item, index) => ({
          id: item.id,
          title: item.title,
          meta: item.note,
          detail: (
            <>
              <Facts item={item} facts={FACTS.slice(0, 1)} />
              <MobileDetails
                label="What you receive and scope"
                context={item.title}
                first={index === 0}
                className={styles.more}
              >
                <Facts item={item} facts={FACTS.slice(1)} />
              </MobileDetails>
            </>
          ),
        }))}
      />
    </Section>
  );
}

function Facts({
  item,
  facts,
}: {
  item: ConsultingContent['engagements']['items'][number];
  facts: (typeof FACTS)[number][];
}) {
  return (
    <dl className={styles.facts}>
      {facts.map(([key, term]) => (
        <div key={key}>
          <dt className="mono">{term}</dt>
          <dd>{item[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
