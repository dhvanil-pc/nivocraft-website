import { Newsreader } from 'next/font/google';
import { type ReactNode } from 'react';

import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

import '@/styles/site.css';

/** Display serif for headings. One weight keeps the download small. */
const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['500'],
  display: 'swap',
  variable: '--font-newsreader',
});

/**
 * Page shell for every redesigned page: header, main landmark and footer inside the `.site` scope.
 * The Med Spas page keeps the original PageFrame and is not affected by anything in here.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${newsreader.variable}`}>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
