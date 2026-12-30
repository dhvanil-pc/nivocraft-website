import Image from 'next/image';
import Link from 'next/link';
import { type Metadata } from 'next';

import { BRAND } from '@/config/brand';
import { ROUTES } from '@/config/routes';

import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: 'Home', href: ROUTES.home, text: 'What NivoCraft does and who we help' },
  { label: 'Services', href: ROUTES.services, text: 'AI automation, websites and AI consulting' },
  { label: 'Case studies', href: ROUTES.caseStudies, text: 'Projects you can inspect' },
  { label: 'Contact', href: ROUTES.contact, text: 'Send a message or book a call' },
];

/**
 * 404 page. The root not-found file is part of every route's tree, so it stays self-contained
 * (its own small stylesheet, no site frame or extra fonts) to add nothing to other pages,
 * including the frozen Med Spas page.
 */
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <div className={styles.inner}>
        <Link href={ROUTES.home} aria-label="NivoCraft home">
          <Image
            src={BRAND.logoHorizontalDark.src}
            alt=""
            width={BRAND.logoHorizontalDark.width}
            height={BRAND.logoHorizontalDark.height}
            sizes="150px"
            className={styles.logo}
          />
        </Link>
        <h1 className={styles.title}>We couldn’t find that page</h1>
        <p className={styles.text}>The link may be old or mistyped. One of these might help:</p>
        <ul className={styles.links}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
              <span>{link.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
