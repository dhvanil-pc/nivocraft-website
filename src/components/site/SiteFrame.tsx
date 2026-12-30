import { Familjen_Grotesk } from 'next/font/google';
import { type ReactNode } from 'react';

import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

import '@/styles/site.css';

/** Display face for headings: a grotesque with some character, close in weight to the wordmark. */
const familjen = Familjen_Grotesk({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  variable: '--font-familjen',
});

/**
 * Page shell for every redesigned page: header, main landmark and footer inside the `.site` scope.
 * The Med Spas page keeps the original PageFrame and is not affected by anything in here.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${familjen.variable}`}>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
