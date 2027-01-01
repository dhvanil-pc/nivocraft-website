import { Figtree, IBM_Plex_Mono } from 'next/font/google';
import { type Metadata, type Viewport } from 'next';
import { type ReactNode } from 'react';

import { BookingDialog } from '@/components/shared/BookingDialog';
import { JsonLd } from '@/components/shared/JsonLd';
import { SITE } from '@/config/site';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo/json-ld';
import { rootMetadata } from '@/lib/seo/metadata';

import '@/styles/globals.css';

const figtree = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-figtree',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  variable: '--font-plex-mono',
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: '#f7f4ee',
  colorScheme: 'light',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={SITE.language}
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${plexMono.variable}`}
    >
      <body id="top">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <BookingDialog />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
