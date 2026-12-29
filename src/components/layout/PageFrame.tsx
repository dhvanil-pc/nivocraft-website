import { type ReactNode } from 'react';

import { Footer } from './Footer';
import { SiteHeader } from './SiteHeader';
import styles from './PageFrame.module.css';

export interface PageFrameProps {
  children: ReactNode;
  /** Color of the last section, so the footer's curved edge continues it. */
  endsOn?: 'dark' | 'light';
}

/**
 * Original page shell (header, main landmark, footer), kept for the Med Spas page. Redesigned pages
 * use SiteFrame from components/site instead.
 */
export function PageFrame({ children, endsOn = 'dark' }: PageFrameProps) {
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <Footer above={endsOn} />
    </>
  );
}
