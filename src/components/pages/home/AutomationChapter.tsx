import { ChevronDown } from 'lucide-react';

import { Blueprint } from '@/components/patterns/Blueprint';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HomeAutomationContent } from '@/types/pages/home';

import { ChapterHeading } from './ChapterHeading';

import styles from './AutomationChapter.module.css';

function Cells({
  columns: [, today, automated, benefit],
  row,
}: {
  columns: HomeAutomationContent['columns'];
  row: HomeAutomationContent['rows'][number];
}) {
  return (
    <dl className={styles.cells}>
      {[
        [today, row.manual],
        [automated, row.automated],
        [benefit, row.benefit],
      ].map(([term, value]) => (
        <div key={term}>
          <dt className={`mono ${styles.term}`}>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Chapter 01: three workflows before and after, then the night band that draws one of them. */
export function AutomationChapter({ content }: { content: HomeAutomationContent }) {
  const [problem, today, automated, benefit] = content.columns;
  const { blueprint } = content;
  return (
    <>
      <Section labelledBy="automation-title">
        <ChapterHeading id="automation-title" chapter={content} />
        {/* Column names for sighted desktop readers; each row repeats them as its own terms. */}
        <div className={`mono ${styles.columns}`} aria-hidden="true">
          <span>{problem}</span>
          <span>{today}</span>
          <span>{automated}</span>
          <span>{benefit}</span>
        </div>
        <ul className={styles.rows}>
          {content.rows.map((row) => (
            <li key={row.problem} className={styles.row}>
              <h3 className={styles.problem}>{row.problem}</h3>
              <Cells columns={content.columns} row={row} />
            </li>
          ))}
        </ul>
        {/* Small screens: the same rows as disclosures. CSS shows one of the two lists. */}
        <div className={styles.disclosures}>
          {content.rows.map((row, index) => (
            <details key={row.problem} className={styles.disclosure} open={index === 0}>
              <summary className={styles.summary}>
                <h3 className={styles.problem}>{row.problem}</h3>
                <ChevronDown aria-hidden="true" className={styles.chevron} />
              </summary>
              <Cells columns={content.columns} row={row} />
            </details>
          ))}
        </div>
      </Section>

      <Section tone="night" labelledBy="blueprint-title">
        <SectionHeading
          id="blueprint-title"
          headline={blueprint.headline}
          lead={blueprint.description}
          className={styles.heading}
        />
        <Blueprint
          label={blueprint.label}
          nodes={blueprint.nodes.map((node, index) => ({ ...node, now: index === 2 }))}
        />
        <p className={styles.footnote}>{blueprint.footnote}</p>
      </Section>
    </>
  );
}
