import { type Metadata } from 'next';
import Link from 'next/link';

import { ROUTES } from '@/config/routes';

import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <p className={styles.eyebrow}>404</p>
        <h1>We couldn&apos;t find that page</h1>
        <p className={styles.lead}>
          The link may be old or mistyped. <Link href={ROUTES.home}>Go to the homepage</Link>.
        </p>
      </div>
    </main>
  );
}
