import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HomeProcessContent } from '@/types/pages/home';

import styles from './ProcessSteps.module.css';

/** Six numbered steps: a vertical rail on phones, a timeline across on wide screens. */
export function ProcessSteps({ content }: { content: HomeProcessContent }) {
  return (
    <Section labelledBy="process-title">
      <SectionHeading
        id="process-title"
        headline={content.headline}
        lead={content.description}
        className={styles.heading}
      />
      <ol className={styles.steps}>
        {content.steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={`mono ${styles.number}`} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.description}>{step.description}</p>
            <p className={styles.receive}>
              <span className={`mono ${styles.receiveLabel}`}>{content.receiveLabel}</span>
              {step.receive}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
