import { type ReactNode } from 'react';

import styles from './MessagePage.module.css';

export interface MessagePageProps {
  title: string;
  /** Short mono line above the title. */
  eyebrow?: string;
  children: ReactNode;
}

/** Short full-page message, such as "not found" or "something went wrong". */
export function MessagePage({ title, eyebrow, children }: MessagePageProps) {
  return (
    <div className={`container ${styles.page}`}>
      {eyebrow && <p className="mono">{eyebrow}</p>}
      <h1>{title}</h1>
      {children}
    </div>
  );
}
