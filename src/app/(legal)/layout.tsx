import { type ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ROUTES } from '@/config/routes';
import { NAVIGATION } from '@/content/navigation';

/** Shared frame for the legal pages. Menu links lead back to the home page sections. */
export default function LegalLayout({ children }: Readonly<{ children: ReactNode }>) {
  const items = NAVIGATION.primary.map((item) => ({
    ...item,
    href: `${ROUTES.home}${item.href}`,
  }));

  return (
    <>
      <SiteHeader items={items} cta={NAVIGATION.cta} />
      <main id="main">{children}</main>
      <Footer onHomePage={false} />
    </>
  );
}
