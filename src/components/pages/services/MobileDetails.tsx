import { type ReactNode } from 'react';

import styles from './MobileDetails.module.css';

export interface MobileDetailsProps {
  /** Visible summary text on phones. */
  label: string;
  /** Which item this belongs to, read after the label by screen readers. */
  context: string;
  /** Stays open on phones. */
  first?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Detail that folds away on phones and is always shown from 768px. The server renders it open,
 * so nothing is hidden without JavaScript; MobileDetailsController does the folding.
 */
export function MobileDetails({ label, context, first, className, children }: MobileDetailsProps) {
  return (
    <details className={className} data-compact="" data-first={first ? '' : undefined} open>
      <summary className={styles.summary}>
        {label}
        <span className="visually-hidden">: {context}</span>
      </summary>
      {children}
    </details>
  );
}
