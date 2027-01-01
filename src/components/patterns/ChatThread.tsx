import { cx } from '@/lib/utils/cx';

import styles from './ChatThread.module.css';

export interface ChatMessage {
  /** `in`: the customer. `out`: the business or system. `note`: a centred status line. */
  from: 'in' | 'out' | 'note';
  text: string;
  /** Who and when, e.g. "Customer · 9:47 PM". */
  meta?: string;
  /** For a `note` that reports success, e.g. "Booked". */
  success?: boolean;
}

export interface ChatThreadProps {
  messages: ChatMessage[];
  /** Accessible name, e.g. "Example conversation". */
  label: string;
  className?: string;
}

/** A static message thread. Put it inside a Window and label it as an example. */
export function ChatThread({ messages, label, className }: ChatThreadProps) {
  return (
    <ol className={cx(styles.thread, className)} aria-label={label}>
      {messages.map((message, index) => (
        <li
          key={index}
          className={cx(styles.message, styles[message.from], message.success && styles.success)}
        >
          {message.meta && <span className={cx('mono', styles.meta)}>{message.meta}</span>}
          <span className={styles.bubble}>{message.text}</span>
        </li>
      ))}
    </ol>
  );
}
