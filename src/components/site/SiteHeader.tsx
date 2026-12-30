import Image from 'next/image';
import Link from 'next/link';

import { BRAND } from '@/config/brand';
import { ROUTES } from '@/config/routes';
import { DISCOVERY_CTA } from '@/content/cta';
import { SITE_NAV } from '@/content/site/nav';

import { Button } from './Button';
import { MobileMenu } from './MobileMenu';
import styles from './SiteHeader.module.css';

/**
 * Server-rendered header. Desktop menus open on hover and on keyboard focus with CSS alone, so the
 * header ships almost no JavaScript; only the small-screen menu button is a client component.
 */
export function SiteHeader() {
  return (
    <header className={`tone-ink ${styles.header}`}>
      <div className={`wrap ${styles.inner}`}>
        <Link href={ROUTES.home} className={styles.brand} aria-label="NivoCraft home">
          <Image
            src={BRAND.logoHorizontalDark.src}
            alt=""
            width={BRAND.logoHorizontalDark.width}
            height={BRAND.logoHorizontalDark.height}
            sizes="160px"
            className={styles.logo}
            priority
          />
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.list}>
            {SITE_NAV.map((item) => (
              <li key={item.href} className={item.children ? styles.hasMenu : undefined}>
                <Link href={item.href} className={styles.top}>
                  {item.label}
                  {item.children && (
                    <svg
                      aria-hidden="true"
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      className={styles.chevron}
                    >
                      <path
                        d="M1.5 3.5 5 7l3.5-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  )}
                </Link>
                {item.children && (
                  <div className={`tone-white ${styles.panel}`}>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className={styles.panelLink}>
                            <span className={styles.panelLabel}>{child.label}</span>
                            {child.note && <span className={styles.panelNote}>{child.note}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button href={DISCOVERY_CTA.href} className={styles.cta}>
            <span className={styles.ctaLong}>{DISCOVERY_CTA.label}</span>
            <span className={styles.ctaShort}>Book a call</span>
          </Button>
          <MobileMenu items={SITE_NAV} cta={DISCOVERY_CTA} />
        </div>
      </div>
    </header>
  );
}
