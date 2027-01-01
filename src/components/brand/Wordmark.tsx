import { cx } from '@/lib/utils/cx';

import styles from './Wordmark.module.css';

export interface WordmarkProps {
  /** `night` for dark surfaces; `light` for canvas, sand and white. */
  tone?: 'light' | 'night';
  className?: string;
}

/** The NivoCraft lockup: an ember "step" mark and the lowercase name. Accessible name "NivoCraft". */
export function Wordmark({ tone = 'light', className }: WordmarkProps) {
  return (
    <span className={cx(styles.wordmark, tone === 'night' && styles.night, className)}>
      <svg className={styles.mark} viewBox="0 0 22 22" aria-hidden="true" focusable="false">
        <rect width="22" height="22" rx="6" className={styles.tile} />
        <path
          d="M6.5 15.5V7.5l9 4v4"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="6.5" cy="15.5" r="2.25" fill="#fff" />
        <circle cx="15.5" cy="15.5" r="2.25" fill="#fff" />
      </svg>
      <span aria-hidden="true">nivocraft</span>
      <span className="visually-hidden">NivoCraft</span>
    </span>
  );
}
