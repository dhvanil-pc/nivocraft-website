import { type ReactNode } from 'react';

import { Footer } from './Footer';
import styles from './PageFrame.module.css';

export interface PageFrameProps {
  children: ReactNode;
  /** Color of the last section, so the footer's curved edge continues it. */
  endsOn?: 'dark' | 'light';
}

/** Main landmark and footer for a page. The header lives in the root layout. */
export function PageFrame({ children, endsOn = 'dark' }: PageFrameProps) {
  return (
    <>
      <main id="main" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <Footer above={endsOn} />
    </>
  );
}
