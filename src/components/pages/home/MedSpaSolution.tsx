import { Ledger } from '@/components/patterns/Ledger';
import { Window } from '@/components/patterns/Window';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeMedSpaContent } from '@/types/pages/home';

import styles from './MedSpaSolution.module.css';

/** The featured industry, on the page's one sand band, with an example inbox. */
export function MedSpaSolution({ content }: { content: HomeMedSpaContent }) {
  return (
    <Section tone="sand" labelledBy="med-spa-title">
      <SectionHeading
        id="med-spa-title"
        headline={content.headline}
        lead={content.description}
        className={styles.heading}
      />
      <div className={styles.layout}>
        <Window title={content.inbox.title}>
          <ul className={styles.inbox}>
            {content.inbox.rows.map((row) => (
              <li key={row.time}>
                <span className={`mono ${styles.meta}`}>
                  {row.time} · {row.channel}
                </span>
                <span className={styles.message}>{row.message}</span>
                <span className={styles.status}>{row.status}</span>
              </li>
            ))}
          </ul>
        </Window>
        <div>
          <Ledger
            titleAs="h3"
            rows={content.capabilities.map((item) => ({
              title: item.title,
              detail: item.description,
            }))}
            className={styles.capabilities}
          />
          <TextLink href={content.link.href} className={styles.link}>
            {content.link.label}
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
