import Image from 'next/image';
import Link from 'next/link';

import { BOOKING_URL, BUSINESS, SOCIAL_LINKS } from '@/config/business';
import { BRAND } from '@/config/brand';
import { ROUTES } from '@/config/routes';
import { DISCOVERY_CTA } from '@/content/cta';
import { COOKIE_POLICY, PRIVACY_POLICY, TERMS_AND_CONDITIONS } from '@/content/legal';
import { FOOTER_TAGLINE, SITE_NAV } from '@/content/site/nav';

import styles from './SiteFooter.module.css';

const SOCIAL_LABELS = { linkedin: 'LinkedIn', instagram: 'Instagram', x: 'X', youtube: 'YouTube' };

/** Footer columns mirror the header menus, so nothing is only reachable from one of them. */
export function SiteFooter() {
  const services = SITE_NAV.find((item) => item.href === ROUTES.services);
  const industries = SITE_NAV.find((item) => item.href === ROUTES.industries);
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.about}>
          <Link href={ROUTES.home} aria-label="NivoCraft home" className={styles.brand}>
            <Image
              src={BRAND.logoHorizontalDark.src}
              alt=""
              width={BRAND.logoHorizontalDark.width}
              height={BRAND.logoHorizontalDark.height}
              sizes="150px"
              className={styles.logo}
            />
          </Link>
          <p className={styles.tagline}>{FOOTER_TAGLINE}</p>
          <p>
            <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
              {BUSINESS.email}
            </a>
          </p>
        </div>

        <FooterColumn
          title="Services"
          links={[...(services?.children ?? []), { label: 'All services', href: ROUTES.services }]}
        />
        <FooterColumn
          title="Industries"
          links={[
            ...(industries?.children ?? []),
            { label: 'All industries', href: ROUTES.industries },
          ]}
        />
        <FooterColumn
          title="Company"
          links={[
            { label: 'Case Studies', href: ROUTES.caseStudies },
            { label: 'About', href: ROUTES.about },
            { label: 'Contact', href: ROUTES.contact },
            { label: DISCOVERY_CTA.label, href: BOOKING_URL },
          ]}
        />
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <p>
          © {year} {`NivoCraft`}. Serving businesses across the United States.
        </p>
        <ul className={styles.legal}>
          {[PRIVACY_POLICY, TERMS_AND_CONDITIONS, COOKIE_POLICY].map((page) => (
            <li key={page.path}>
              <Link href={page.path}>{page.title}</Link>
            </li>
          ))}
          {SOCIAL_LINKS.map((link) => (
            <li key={link.url}>
              <a href={link.url} rel="me noopener">
                {SOCIAL_LABELS[link.platform]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className={styles.title}>{title}</p>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.href}>
            {link.href === BOOKING_URL ? (
              <a href={link.href} data-booking target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ) : (
              <Link href={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
