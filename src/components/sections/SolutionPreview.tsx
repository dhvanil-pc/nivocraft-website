import { Check } from 'lucide-react';

import { cx } from '@/lib/utils/cx';
import { type SolutionMessage, type SolutionPanel } from '@/types/sections';

import styles from './SolutionPreview.module.css';

/** Example of one automation at work. The outcome always comes last, after the check it depends on. */
export function SolutionPreview({
  panel,
  speaker = 'Patient',
}: {
  panel: SolutionPanel;
  /** Who writes in, for screen readers: a patient, a customer or a visitor. */
  speaker?: string;
}) {
  return (
    <div className={styles.preview}>
      <p className={styles.header}>
        <b className={styles.title}>{panel.title}</b>
        <span className={styles.meta}>{panel.meta}</span>
      </p>

      <div className={styles.body}>
        {panel.type === 'chat' &&
          panel.messages.map((message, index) => (
            <Message key={index} message={message} speaker={speaker} />
          ))}

        {panel.type === 'booking' && (
          <>
            <ul className={styles.days}>
              {panel.days.map((day) => (
                <li key={day.label} className={cx(styles.day, day.selected && styles.daySelected)}>
                  {day.label}
                  <b className={styles.dayNumber}>{day.day}</b>
                </li>
              ))}
            </ul>
            <ul className={styles.slots}>
              {panel.slots.map((slot) => (
                <li
                  key={slot.label}
                  className={cx(
                    styles.slot,
                    slot.selected && styles.slotSelected,
                    slot.unavailable && styles.slotUnavailable,
                  )}
                >
                  {slot.label}
                  {slot.unavailable && <span className="visually-hidden"> (taken)</span>}
                </li>
              ))}
            </ul>
            <Message message={{ kind: 'check', text: panel.check }} speaker={speaker} />
          </>
        )}

        {panel.type === 'crm' && (
          <dl className={styles.fields}>
            {panel.fields.map((field) => (
              <div key={field.label} className={styles.field}>
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className={styles.outcome}>
        <span className={styles.outcomeIcon} aria-hidden="true">
          <Check width={18} height={18} strokeWidth={3} />
        </span>
        <p>
          <b className={styles.outcomeTitle}>{panel.outcome.title}</b>
          {panel.outcome.detail}
        </p>
      </div>
    </div>
  );
}

function Message({ message, speaker }: { message: SolutionMessage; speaker: string }) {
  if (message.kind === 'stamp') return <p className={styles.stamp}>{message.text}</p>;
  if (message.kind === 'check') {
    return (
      <p className={styles.check}>
        <Check aria-hidden="true" width={16} height={16} strokeWidth={2.5} />
        {message.text}
      </p>
    );
  }
  return (
    <p className={cx(styles.bubble, message.kind === 'in' ? styles.bubbleIn : styles.bubbleOut)}>
      <span className="visually-hidden">
        {message.kind === 'in' ? `${speaker}: ` : 'Assistant: '}
      </span>
      {message.text}
    </p>
  );
}
