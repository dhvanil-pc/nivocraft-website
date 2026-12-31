import { Instrument_Serif, Inter } from 'next/font/google';
import { type Metadata, type Viewport } from 'next';
import { type ReactNode } from 'react';

import { BookingDialog } from '@/components/shared/BookingDialog';
import { JsonLd } from '@/components/shared/JsonLd';
import { SITE } from '@/config/site';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo/json-ld';
import { rootMetadata } from '@/lib/seo/metadata';

import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument',
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: '#0b202b',
  colorScheme: 'light',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={SITE.language} className={`${inter.variable} ${instrumentSerif.variable}`}>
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
