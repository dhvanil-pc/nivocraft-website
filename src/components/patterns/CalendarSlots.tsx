import { Check } from 'lucide-react';

import { cx } from '@/lib/utils/cx';

import styles from './CalendarSlots.module.css';

export interface CalendarSlot {
  label: string;
  state?: 'open' | 'taken' | 'selected';
}

export interface CalendarSlotsProps {
  /** e.g. "Thursday, June 12". */
  day: string;
  slots: CalendarSlot[];
  /** Success line, e.g. "Booked: 10:30 AM". */
  status?: string;
  className?: string;
}

/** A static picture of appointment times. Nothing here is clickable. */
export function CalendarSlots({ day, slots, status, className }: CalendarSlotsProps) {
  return (
    <div className={cx(styles.calendar, className)}>
      <p className={cx('mono', styles.day)}>{day}</p>
      <ul className={styles.slots}>
        {slots.map(({ label, state = 'open' }) => (
          <li key={label} className={cx(styles.slot, styles[state])}>
            {label}
            {state !== 'open' && <span className="visually-hidden"> ({state})</span>}
          </li>
        ))}
      </ul>
      {status && (
        <p className={styles.status}>
          <Check aria-hidden="true" width={18} height={18} />
          {status}
        </p>
      )}
    </div>
  );
}
