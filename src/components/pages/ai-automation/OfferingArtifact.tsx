import { CalendarSlots } from '@/components/patterns/CalendarSlots';
import { ChatThread } from '@/components/patterns/ChatThread';
import { Window } from '@/components/patterns/Window';
import { type SolutionPanel } from '@/types/sections';

import styles from './OfferingChapters.module.css';

/** The example beside an offering: a conversation, a calendar or a client record. */
export function OfferingArtifact({ panel, note }: { panel: SolutionPanel; note: string }) {
  const { outcome } = panel;
  const result = `${outcome.title}: ${outcome.detail}`;

  return (
    <figure className={styles.artifact}>
      <Window title={`${panel.title} · ${panel.meta}`}>
        {panel.type === 'chat' && (
          <ChatThread
            label={`${note}: conversation`}
            messages={[
              ...panel.messages.map(({ kind, text }) => ({
                from: kind === 'in' || kind === 'out' ? kind : ('note' as const),
                text,
              })),
              { from: 'note', text: result, success: true },
            ]}
          />
        )}
        {panel.type === 'booking' && (
          <CalendarSlots
            day={panel.days
              .filter((day) => day.selected)
              .map(({ label, day }) => `${label} ${day}`)
              .join()}
            slots={panel.slots.map(({ label, selected, unavailable }) => ({
              label,
              state: selected ? 'selected' : unavailable ? 'taken' : 'open',
            }))}
            status={result}
          />
        )}
        {panel.type === 'crm' && (
          <>
            <dl className={styles.record}>
              {panel.fields.map(({ label, value }) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.result}>{result}</p>
          </>
        )}
      </Window>
      <figcaption className={`mono ${styles.note}`}>{note}</figcaption>
    </figure>
  );
}
