import { type ReactNode } from 'react';

import { PageFrame } from '@/components/layout/PageFrame';

/** Shared frame for the legal pages. */
export default function LegalLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <PageFrame endsOn="light">{children}</PageFrame>;
}
