import { type ReactNode } from 'react';

import { DISCOVERY_CTA } from '@/content/cta';
import { type CtaContent } from '@/types/content';

import { Footer } from './Footer';
import { SiteHeader } from './SiteHeader';
import styles from './PageFrame.module.css';

export interface PageFrameProps {
  children: ReactNode;
  /** Ignored. Kept so older pages still type-check; the footer is always the night band. */
  endsOn?: 'dark' | 'light';
  /** Booking button in the header and footer. Med Spas passes its own wording. */
  cta?: CtaContent;
}

/** The one page shell: header, main landmark and footer. */
export function PageFrame({ children, cta = DISCOVERY_CTA }: PageFrameProps) {
  return (
    <>
      <SiteHeader cta={cta} />
      <main id="main" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <Footer cta={cta} />
    </>
  );
}
