import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './Chip.module.css';

export interface ChipProps {
  children: ReactNode;
  /** A 14px decorative icon, e.g. `<Icon name="Mail" size={14} />`. */
  icon?: ReactNode;
  className?: string;
}

/** Mono label in a pill, for tool names and short tags. */
export function Chip({ children, icon, className }: ChipProps) {
  return (
    <span className={cx('mono', styles.chip, className)}>
      {icon}
      {children}
    </span>
  );
}
