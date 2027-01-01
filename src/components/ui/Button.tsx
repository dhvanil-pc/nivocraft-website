import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { type ReactNode } from 'react';

import { BOOKING_URL } from '@/config/business';
import { cx } from '@/lib/utils/cx';

import styles from './Button.module.css';

export interface ButtonProps {
  href: string;
  children: ReactNode;
  /** `outline` is the old name for `secondary`. */
  variant?: 'primary' | 'secondary' | 'text' | 'outline';
  /** Only needed to force night colours; inside a night Section it is automatic. */
  tone?: 'light' | 'night' | 'dark';
  size?: 'default' | 'large' | 'sm';
  /** Trailing arrow. Text buttons always have one. */
  arrow?: boolean;
  className?: string;
}

/** Pill link-button. A booking link is a plain `<a data-booking>` that BookingDialog enhances. */
export function Button({
  href,
  children,
  variant = 'primary',
  tone,
  size = 'default',
  arrow = false,
  className,
}: ButtonProps) {
  const isBooking = href === BOOKING_URL;
  const Element = isBooking || /^(mailto:|tel:|https?:)/.test(href) ? 'a' : Link;
  /* Booking links open the dialog; without JavaScript they open Cal.com in a new tab. */
  const bookingProps = isBooking
    ? { target: '_blank', rel: 'noopener noreferrer', 'data-booking': '' }
    : {};
  const night = tone === 'night' || tone === 'dark';

  return (
    <Element
      href={href}
      {...bookingProps}
      className={cx(
        styles.button,
        styles[variant === 'outline' ? 'secondary' : variant],
        size === 'large' && styles.large,
        size === 'sm' && styles.small,
        night && 'on-night',
        className,
      )}
    >
      {children}
      {(arrow || variant === 'text') && (
        <ArrowRight aria-hidden="true" className={styles.arrow} width={18} height={18} />
      )}
    </Element>
  );
}
