import { type ReactNode } from 'react';

import { DISCOVERY_CTA } from '@/content/cta';
import { type CtaContent } from '@/types/content';

import { Footer } from './Footer';
import { SiteHeader } from './SiteHeader';
import styles from './PageFrame.module.css';

export interface PageFrameProps {
  children: ReactNode;
  /** Color of the last section, so the footer's curved edge continues it. */
  endsOn?: 'dark' | 'light';
  /** Booking button in the header and footer. Med Spas passes its own wording. */
  cta?: CtaContent;
}

/** The one page shell: header, main landmark and footer. */
export function PageFrame({ children, endsOn = 'dark', cta = DISCOVERY_CTA }: PageFrameProps) {
  return (
    <>
      <SiteHeader cta={cta} />
      <main id="main" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <Footer above={endsOn} cta={cta} />
    </>
  );
}
