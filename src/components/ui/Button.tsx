import Link from 'next/link';
import { ArrowRight, CirclePlay, Play } from 'lucide-react';
import { type ReactNode } from 'react';

import { BOOKING_URL } from '@/config/business';
import { cx } from '@/lib/utils/cx';

import styles from './Button.module.css';

export interface ButtonProps {
  href: string;
  children: ReactNode;
  /** Teal fill (primary) or teal outline (outline). */
  variant?: 'primary' | 'outline';
  /** Mint fill and outline on dark backgrounds. */
  tone?: 'light' | 'dark';
  size?: 'default' | 'sm';
  /** Adds the trailing arrow used on call-to-action buttons. */
  arrow?: boolean;
  /** Adds the leading play glyph used on the demo button. */
  play?: boolean;
  /** Leading outlined play-in-circle glyph, for secondary demo links. */
  playOutline?: boolean;
  className?: string;
}

/** Pill link-button driven by --button-* tokens. Always renders a link to a section or route. */
export function Button({
  href,
  children,
  variant = 'primary',
  tone = 'light',
  size = 'default',
  arrow = false,
  play = false,
  playOutline = false,
  className,
}: ButtonProps) {
  const isBooking = href === BOOKING_URL;
  const Element = isBooking ? 'a' : Link;
  /* Booking links open the dialog; without JavaScript they open Cal.com in a new tab. */
  const bookingProps = isBooking
    ? { target: '_blank', rel: 'noopener noreferrer', 'data-booking': '' }
    : {};

  return (
    <Element
      href={href}
      {...bookingProps}
      className={cx(
        styles.button,
        size === 'sm' && styles.small,
        variant === 'primary' && styles.primary,
        variant === 'outline' && styles.outline,
        tone === 'dark' && styles.dark,
        className,
      )}
    >
      {play && (
        <Play
          aria-hidden="true"
          className={styles.icon}
          width={18}
          height={18}
          fill="currentColor"
        />
      )}
      {playOutline && (
        <CirclePlay aria-hidden="true" className={styles.icon} width={20} height={20} />
      )}
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className={cx(styles.icon, styles.arrow)}
          width={18}
          height={18}
        />
      )}
    </Element>
  );
}
