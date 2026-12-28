import { Icon } from '@/components/ui/Icon';

import styles from './LumenPreview.module.css';

const STEPS = [
  { icon: 'MessageCircle', time: '9:47 PM', text: 'Maya asks about price and Saturday' },
  { icon: 'CalendarCheck', time: '9:48 PM', text: 'Consultation booked, Sat 10:00 AM' },
  { icon: 'Contact', time: '9:48 PM', text: 'Patient record created' },
  { icon: 'BellRing', time: 'Fri, 9:00 AM', text: 'Reminder sent, Maya confirms' },
];

/** The demonstration clinic's activity log, using its fictional patient. */
export function LumenPreview() {
  return (
    <div className={styles.frame}>
      <p className={styles.head}>
        <b className={styles.brand}>Lumen Aesthetics</b>
        <span>Fictional clinic</span>
      </p>
      <ul className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.text} className={styles.step}>
            <span className={styles.icon}>
              <Icon name={step.icon} size={20} />
            </span>
            <span className={styles.text}>{step.text}</span>
            <span className={styles.time}>{step.time}</span>
          </li>
        ))}
      </ul>
      <p className={styles.foot}>The clinic closed at 6:00 PM.</p>
    </div>
  );
}
