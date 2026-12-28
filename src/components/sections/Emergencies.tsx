import { ArrowRight } from 'lucide-react';

import { Section } from '@/components/ui/Section';
import { type HvacPageContent } from '@/types/sections';

import styles from './Emergencies.module.css';

/** Rules for the conversations automation must hand over. */
export function Emergencies({ content }: { content: HvacPageContent['emergencies'] }) {
  return (
    <Section id="emergency-rules" intro={content} tone="navy" layout="split">
      <ul className={styles.rules}>
        {content.rules.map((rule) => (
          <li key={rule.when} className={styles.rule}>
            <h3 className={styles.when}>{rule.when}</h3>
            <p className={styles.then}>
              <ArrowRight aria-hidden="true" width={20} height={20} />
              {rule.then}
            </p>
          </li>
        ))}
      </ul>
      <p className={styles.note}>{content.note}</p>
    </Section>
  );
}
