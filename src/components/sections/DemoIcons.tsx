import { type DemoFeature } from '@/types/sections';

import styles from './Demo.module.css';

/**
 * Four small line illustrations, one per feature. Same 48px grid, 2px stroke and two brand
 * colours, with one filled mint detail that nudges on hover. Decorative: the text carries meaning.
 * The reply and handoff drawings are shifted so all four share one optical center (about y 23).
 */
export function DemoIcon({ art }: { art: DemoFeature['art'] }) {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 48 48"
      width="48"
      height="48"
      aria-hidden="true"
      focusable="false"
    >
      {art === 'reply' && (
        <g transform="translate(0 2)">
          <path d="M11 9h22a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H21l-8 7v-7h-2a5 5 0 0 1-5-5V14a5 5 0 0 1 5-5z" />
          <path d="M13 17h12M13 23h8" />
          <path className={styles.mint} d="M39 3l-8 12h5l-3 10 10-13h-5z" />
        </g>
      )}
      {art === 'booking' && (
        <>
          <rect x="7" y="10" width="34" height="30" rx="5" />
          <path d="M7 19h34M16 6v8M32 6v8" />
          <circle cx="15" cy="27" r="1.2" className={styles.dot} />
          <circle cx="23" cy="27" r="1.2" className={styles.dot} />
          <circle cx="15" cy="34" r="1.2" className={styles.dot} />
          <circle cx="23" cy="34" r="1.2" className={styles.dot} />
          <g className={styles.mintGroup}>
            <circle className={styles.mint} cx="32" cy="32" r="6" />
            <path d="M29.2 32.2l2.1 2.1 3.8-4.2" />
          </g>
        </>
      )}
      {art === 'recovery' && (
        <>
          <path d="M39 17A16 16 0 1 0 40 27" />
          <path d="M40 8v9h-9" />
          <circle className={styles.mint} cx="24" cy="24" r="5.5" />
        </>
      )}
      {art === 'handoff' && (
        <g transform="translate(0 -3)">
          <path d="M8 13h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-4l-4 4v-4H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z" />
          <path d="M25 22h7M29 18l4 4-4 4" />
          <circle className={styles.mint} cx="39" cy="14" r="5" />
          <path d="M31 38c0-5 3.6-8 8-8s8 3 8 8" />
        </g>
      )}
    </svg>
  );
}
