import { BellRing, CalendarCheck, Contact, MessageCircle } from 'lucide-react';

import styles from './LumenLog.module.css';

const STEPS = [
  { Icon: MessageCircle, time: '9:47 PM', text: 'Maya asks about price and Saturday' },
  { Icon: CalendarCheck, time: '9:48 PM', text: 'Consultation booked, Sat 10:00 AM' },
  { Icon: Contact, time: '9:48 PM', text: 'Patient record created' },
  { Icon: BellRing, time: 'Fri, 9:00 AM', text: 'Reminder sent, Maya confirms' },
];

/**
 * The demonstration clinic's evening, with its fictional patient. The Med Spas page keeps its own
 * version (visuals/LumenPreview), so neither page loads the other's styles.
 */
export function LumenLog() {
  return (
    <div className={`tone-ink ${styles.log}`}>
      <p className={styles.head}>
        <b>Lumen Aesthetics</b>
        <span>Fictional clinic</span>
      </p>
      <ol className={styles.steps}>
        {STEPS.map(({ Icon, time, text }) => (
          <li key={text}>
            <span className={styles.token}>
              <Icon size={20} strokeWidth={2.25} aria-hidden="true" />
            </span>
            <span className={styles.text}>{text}</span>
            <span className={styles.time}>{time}</span>
          </li>
        ))}
      </ol>
      <p className={styles.foot}>The clinic closed at 6:00 PM.</p>
    </div>
  );
}
