import { cx } from '@/lib/utils/cx';

import styles from './Numeral.module.css';

export interface NumeralProps {
  /** Chapter number; 1 renders as "01". */
  value: number;
  className?: string;
}

/** Large light chapter numeral. Decorative: the heading beside it carries the meaning. */
export function Numeral({ value, className }: NumeralProps) {
  return (
    <span className={cx(styles.numeral, className)} aria-hidden="true">
      {String(value).padStart(2, '0')}
    </span>
  );
}
