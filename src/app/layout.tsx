import { Inter, Poppins } from 'next/font/google';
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

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: '#0b202b',
  colorScheme: 'light',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={SITE.language}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${poppins.variable}`}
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
