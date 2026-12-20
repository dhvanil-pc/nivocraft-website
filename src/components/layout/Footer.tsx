import { ArrowUp, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { BUSINESS, SOCIAL_LINKS } from '@/config/business';
import { ROUTES } from '@/config/routes';
import { BRAND } from '@/config/brand';
import { SITE } from '@/config/site';
import { FOOTER } from '@/content/footer';
import { cx } from '@/lib/utils/cx';
import { type SocialLink } from '@/types/content';

import styles from './Footer.module.css';

const SOCIAL_LABELS: Record<SocialLink['platform'], string> = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  x: 'X',
  youtube: 'YouTube',
};

/** Horizontal colors of the closing section's bottom edge, from its center outward. */
const GLOW_STOPS = [
  'var(--color-cta-glow-1)',
  'var(--color-cta-glow-2)',
  'var(--color-cta-glow-3)',
  'var(--color-cta-glow-4)',
  'var(--color-bg-inverse)',
];

/** The icon set has no brand logos. */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.25 0h3.83v1.54h.05c.53-.96 1.84-1.97 3.78-1.97 4.04 0 4.79 2.54 4.79 5.85V21h-4v-5.17c0-1.23-.02-2.82-1.8-2.82-1.8 0-2.08 1.34-2.08 2.73V21H9.25V9.75Z" />
    </svg>
  );
}

export interface FooterProps {
  /** False on other pages: section links lead home, and the curve matches a white page. */
  onHomePage?: boolean;
}

/** Site footer. Contact details and social profiles appear only once they are set. */
export function Footer({ onHomePage = true }: FooterProps) {
  const linkedIn = SOCIAL_LINKS.find(({ platform }) => platform === 'linkedin');
  const otherContacts = [
    ...(BUSINESS.phone ? [{ label: BUSINESS.phone, href: `tel:${BUSINESS.phone}` }] : []),
    ...SOCIAL_LINKS.filter((link) => link !== linkedIn).map(({ platform, url }) => ({
      label: SOCIAL_LABELS[platform],
      href: url,
    })),
  ];

  return (
    <footer className={styles.footer}>
      {/* The section above dips into the footer, so the two dark areas read as separate. */}
      <svg
        className={cx(styles.curve, !onHomePage && styles.curveLight)}
        viewBox="0 0 1890 32"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {onHomePage && (
          <linearGradient
            id="footer-curve-glow"
            gradientUnits="userSpaceOnUse"
            x1="945"
            x2="1890"
            y1="0"
            y2="0"
            spreadMethod="reflect"
          >
            {GLOW_STOPS.map((color, index) => (
              <stop key={color} offset={index / 4} style={{ stopColor: color }} />
            ))}
          </linearGradient>
        )}
        <path
          d="M0 0V15C160 26 320 32 490 32C820 32 1150 0 1480 0C1620 0 1750 5 1890 14V0Z"
          fill={onHomePage ? 'url(#footer-curve-glow)' : undefined}
        />
        {onHomePage && (
          <path
            className={styles.curveLine}
            d="M0 15C160 26 320 32 490 32C820 32 1150 0 1480 0C1620 0 1750 5 1890 14"
          />
        )}
      </svg>
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.brandBlock}>
            <p className={styles.brand}>
              <Image
                src={BRAND.logoHorizontalDark.src}
                alt={SITE.name}
                width={BRAND.logoHorizontalDark.width}
                height={BRAND.logoHorizontalDark.height}
                className={styles.logo}
              />
            </p>
            <p className={styles.description}>{FOOTER.description}</p>
            {linkedIn && (
              <ul className={styles.iconLinks}>
                {linkedIn && (
                  <li>
                    <a
                      href={linkedIn.url}
                      className={styles.iconLink}
                      aria-label={`${SITE.name} on LinkedIn`}
                    >
                      <LinkedInIcon />
                    </a>
                  </li>
                )}
              </ul>
            )}
            {BUSINESS.email && (
              <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
                <Mail aria-hidden="true" width={18} height={18} strokeWidth={1.75} />
                {BUSINESS.email}
              </a>
            )}
            {otherContacts.length > 0 && (
              <ul className={styles.list}>
                {otherContacts.map((contact) => (
                  <li key={contact.href}>
                    <a href={contact.href} className={styles.link}>
                      {contact.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className={styles.nav}>
            {FOOTER.groups.map((group) => (
              <div key={group.title} className={styles.group}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <ul className={styles.list}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={onHomePage ? link.href : `${ROUTES.home}${link.href}`}
                        className={styles.link}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <ul className={styles.bottomLinks}>
            {FOOTER.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#top" className={styles.link}>
                Back to top
                <ArrowUp aria-hidden="true" width={16} height={16} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
