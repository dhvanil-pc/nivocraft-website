import { ArrowUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { BUSINESS, SOCIAL_LINKS } from '@/config/business';
import { BRAND } from '@/config/brand';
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
  /** Color of the section above. The footer is flat navy after either, so it is not used. */
  above?: 'dark' | 'light';
  /** Booking link, listed under Company. */
  cta: CtaContent;
}

/** Site footer. Contact details and social profiles appear only once they are set. */
export function Footer({ cta }: FooterProps) {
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
      <div className={styles.inner}>
        <div className={styles.signoff}>
          <p className={styles.brand}>
            <Image
              src={BRAND.logoHorizontalDark.src}
              alt={SITE.name}
              width={BRAND.logoHorizontalDark.width}
              height={BRAND.logoHorizontalDark.height}
              sizes="(min-width: 768px) 348px, 261px"
              className={styles.logo}
            />
          </p>
          <p className={styles.description}>{FOOTER.description}</p>
          {BUSINESS.email && (
            <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
              {BUSINESS.email}
            </a>
          )}
          {(linkedIn || otherContacts.length > 0) && (
            <ul className={styles.contacts}>
              {linkedIn && (
                <li>
                  <a
                    href={linkedIn.url}
                    className={styles.link}
                    aria-label={`${SITE.name} on LinkedIn`}
                  >
                    LinkedIn
                  </a>
                </li>
              )}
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
            <div key={group.title}>
              <h2 className={styles.groupTitle}>{group.title}</h2>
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

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <a href="#top" className={styles.link}>
            Back to top
            <ArrowUp aria-hidden="true" width={16} height={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
