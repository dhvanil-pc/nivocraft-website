import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './TextLink.module.css';

export interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** Only needed to force night colours; inside a night Section it is automatic. */
  tone?: 'light' | 'night' | 'dark';
  className?: string;
}

/** Inline call to action with a trailing arrow, for links that shouldn't compete with a button. */
export function TextLink({ href, children, tone, className }: TextLinkProps) {
  const Element = /^(mailto:|tel:|https?:)/.test(href) ? 'a' : Link;
  return (
    <Element
      href={href}
      className={cx(styles.link, (tone === 'night' || tone === 'dark') && 'on-night', className)}
    >
      {children}
      <ArrowRight aria-hidden="true" width={18} height={18} />
    </Element>
  );
}
