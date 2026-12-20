import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type ReactNode } from 'react';

import { siteEnv } from '@/config/env';

/**
 * Guard for design-exploration routes (/preview/<section>-v<n>).
 * Always 404s in production and is never indexed. See docs/development-guide.md.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: Readonly<{ children: ReactNode }>) {
  if (!siteEnv.designPreviewsEnabled) notFound();
  return children;
}
