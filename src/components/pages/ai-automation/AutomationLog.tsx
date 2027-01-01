import { Window } from '@/components/patterns/Window';
import { type AutomationLogContent } from '@/types/pages/services';

import styles from './AutomationLog.module.css';

/** Hero artifact: one night of made-up inquiries and what happened to each. */
export function AutomationLog({ log }: { log: AutomationLogContent }) {
  return (
    <Window title={log.disclosure}>
      <h2 className={styles.title}>{log.title}</h2>
      <ol className={styles.entries}>
        {log.entries.map((entry) => (
          <li key={entry.time} className={styles.entry}>
            <p className={`mono ${styles.stamp}`}>
              {entry.time} · {entry.channel}
            </p>
            <p>{entry.asked}</p>
            <p className={styles.outcome}>{entry.outcome}</p>
          </li>
        ))}
      </ol>
    </Window>
  );
}
