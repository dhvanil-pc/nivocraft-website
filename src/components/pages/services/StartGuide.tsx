import { Ledger } from '@/components/patterns/Ledger';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { type ServicesIndexContent } from '@/types/pages/lane-c';

import styles from './Services.module.css';

/** Night band: the problem you have, and the service that starts there. */
export function StartGuide({ content }: { content: ServicesIndexContent['catalog'] }) {
  return (
    <Section id="which-first" tone="night" intro={{ headline: [{ text: content.chooseHeadline }] }}>
      <Ledger
        titleAs="h3"
        rows={content.rows.map((row) => ({
          meta: 'Start here if',
          title: row.startIf,
          detail: <TextLink href={ROUTES.service(row.slug)}>{row.title}</TextLink>,
        }))}
      />
      <p className={styles.combine}>{content.combine}</p>
    </Section>
  );
}
