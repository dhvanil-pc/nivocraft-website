import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { cx } from '@/lib/utils/cx';

import styles from './TextLink.module.css';

export interface TextLinkProps {
  href: string;
  children: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Inline call to action with a trailing arrow, for links that shouldn't compete with a button. */
export function TextLink({ href, children, tone = 'light', className }: TextLinkProps) {
  return (
    <Link href={href} className={cx(styles.link, tone === 'dark' && styles.dark, className)}>
      {children}
      <ArrowRight aria-hidden="true" width={18} height={18} />
    </Link>
  );
}
