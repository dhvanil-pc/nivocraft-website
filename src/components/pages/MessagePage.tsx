import { type ReactNode } from 'react';

import styles from './MessagePage.module.css';

/** Short full-page message, such as "not found" or "something went wrong". */
export function MessagePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.page}>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
