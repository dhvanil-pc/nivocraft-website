import Link from 'next/link';
import { type ReactNode } from 'react';

import { BOOKING_URL } from '@/config/business';
import { DISCOVERY_CTA, DISCOVERY_NOTE } from '@/content/cta';
import { cx } from '@/lib/utils/cx';

import styles from './Button.module.css';

export interface ButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

function isExternal(href: string) {
  return /^https?:\/\//.test(href) || href.startsWith('mailto:');
}

/**
 * A link styled as a button. Its colors come from the tone of the band it sits on. Booking links get `data-booking`, which BookingDialog turns into the
 * Cal.com pop-up; without JavaScript they open Cal.com in a new tab.
 */
export function Button({ href, children, className }: ButtonProps) {
  const classes = cx(styles.button, className);
  if (href === BOOKING_URL) {
    return (
      <a href={href} className={classes} data-booking target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (isExternal(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** The site's one primary action, with its short note. */
export function BookCall({ note = true, className }: { note?: boolean; className?: string }) {
  return (
    <div className={cx(styles.book, className)}>
      <Button href={DISCOVERY_CTA.href}>{DISCOVERY_CTA.label}</Button>
      {note && <p className={styles.note}>{DISCOVERY_NOTE}</p>}
    </div>
  );
}

/** Underlined text link for secondary actions. */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const classes = cx(styles.arrow, className);
  return isExternal(href) ? (
    <a href={href} className={classes}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
