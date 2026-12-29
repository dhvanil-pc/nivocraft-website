import { type ReactNode } from 'react';

import { SiteFrame } from '@/components/site/SiteFrame';

/** Shared frame for the legal pages. */
export default function LegalLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteFrame>{children}</SiteFrame>;
}
