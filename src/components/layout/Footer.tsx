import Link from 'next/link';

import { Wordmark } from '@/components/brand/Wordmark';
import { BUSINESS, SOCIAL_LINKS } from '@/config/business';
import { SITE } from '@/config/site';
import { FOOTER } from '@/content/footer';
import { type CtaContent, type SocialLink } from '@/types/content';

import styles from './Footer.module.css';

const SOCIAL_LABELS: Record<SocialLink['platform'], string> = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  x: 'X',
  youtube: 'YouTube',
};

export interface FooterProps {
  /** Booking link, listed under Company. */
  cta: CtaContent;
}

/** Night-band footer. Phone and social profiles appear only once they are set. */
export function Footer({ cta }: FooterProps) {
  const contacts = [
    ...(BUSINESS.phone ? [{ label: BUSINESS.phone, href: `tel:${BUSINESS.phone}` }] : []),
    ...SOCIAL_LINKS.map(({ platform, url }) => ({ label: SOCIAL_LABELS[platform], href: url })),
  ];

  return (
    <footer className={`on-night ${styles.footer}`}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <Wordmark tone="night" className={styles.brand} />
            <p className={styles.description}>{FOOTER.description}</p>
            <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
              {BUSINESS.email}
            </a>
            {contacts.length > 0 && (
              <ul className={styles.contacts}>
                {contacts.map((contact) => (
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
              <div key={group.title}>
                <h2 className={`mono ${styles.groupTitle}`}>{group.title}</h2>
                <ul className={styles.list}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={styles.link}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {group.booking && (
                    <li>
                      <a
                        href={cta.href}
                        className={styles.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-booking=""
                      >
                        {cta.label}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
