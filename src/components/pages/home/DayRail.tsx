import { ChatThread } from '@/components/patterns/ChatThread';
import { TimeRail, TimeRailItem } from '@/components/patterns/TimeRail';
import { Window } from '@/components/patterns/Window';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type DayArtifact, type HomeDayContent } from '@/types/pages/home';

import styles from './DayRail.module.css';

function Artifact({ artifact }: { artifact: DayArtifact }) {
  switch (artifact.kind) {
    case 'log':
      return (
        <Window title={artifact.title}>
          <ul className={styles.log}>
            {artifact.rows.map((row) => (
              <li key={row}>{row}</li>
            ))}
          </ul>
        </Window>
      );
    case 'website':
      return (
        <Window variant="phone" title={artifact.title} className={styles.phone}>
          <div className={styles.page}>
            <div className={styles.lines} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            {artifact.buttons.map((label) => (
              <span key={label} className={styles.pageButton}>
                {label}
              </span>
            ))}
          </div>
        </Window>
      );
    case 'message':
      return (
        <Window title={artifact.title}>
          <ChatThread label={artifact.title} messages={[{ from: 'out', text: artifact.text }]} />
        </Window>
      );
    case 'chat':
      return (
        <Window title={artifact.title}>
          <ChatThread
            label={artifact.title}
            messages={artifact.messages.map((text, index) =>
              index === artifact.messages.length - 1
                ? { from: 'note', text, success: true }
                : { from: index % 2 === 0 ? 'in' : 'out', text },
            )}
          />
        </Window>
      );
  }
}

/** The page's signature: four moments of one working day. */
export function DayRail({ content }: { content: HomeDayContent }) {
  return (
    <Section labelledBy="day-title">
      <SectionHeading
        id="day-title"
        headline={content.headline}
        lead={content.description}
        className={styles.heading}
      />
      <TimeRail>
        {content.moments.map((moment) => (
          <TimeRailItem
            key={moment.time}
            time={moment.time}
            label={moment.label}
            title={moment.title}
            chips={<Chip>{moment.tag}</Chip>}
            artifact={
              <div className={styles.artifact}>
                <Artifact artifact={moment.artifact} />
              </div>
            }
          >
            <p>
              <strong className={styles.lead}>{content.todayLabel}</strong> {moment.today}
            </p>
            <p>
              <strong className={styles.lead}>{content.withLabel}</strong> {moment.solution}
            </p>
            <p className={styles.benefit}>{moment.benefit}</p>
          </TimeRailItem>
        ))}
      </TimeRail>
    </Section>
  );
}
