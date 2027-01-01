import Image from 'next/image';

import { cx } from '@/lib/utils/cx';
import { type DevicePair as DevicePairContent } from '@/types/pages/home';

import styles from './DevicePair.module.css';

export interface DevicePairProps {
  pair: DevicePairContent;
  /** For the pair on screen when the page opens: both images are preloaded at high priority. */
  priority?: boolean;
  /** `sizes` of the two screenshots. The defaults suit a half-width column. */
  sizes?: { desktop: string; mobile: string };
  /** Below 640px the phone leads and the browser window sits behind it as context. */
  phoneLead?: boolean;
  className?: string;
}

const HALF_COLUMN = {
  desktop: '(min-width: 1200px) 540px, (min-width: 1024px) 46vw, 92vw',
  mobile: '(min-width: 1200px) 170px, (min-width: 1024px) 15vw, 32vw',
};

/** A real website in a browser window, with the same site on a phone in front of it. */
export function DevicePair({
  pair,
  priority,
  sizes = HALF_COLUMN,
  phoneLead,
  className,
}: DevicePairProps) {
  const loading = priority ? ({ preload: true, fetchPriority: 'high' } as const) : {};

  return (
    <figure className={cx(styles.figure, phoneLead && styles.phoneLead, className)}>
      <div className={styles.stage}>
        <div className={styles.browser}>
          <div className={styles.bar} aria-hidden="true">
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.domain}>{pair.domain}</span>
          </div>
          <Image
            src={pair.desktop.src}
            alt={pair.desktop.alt}
            width={pair.desktop.width}
            height={pair.desktop.height}
            sizes={sizes.desktop}
            className={styles.screen}
            {...loading}
          />
        </div>
        <div className={styles.phone}>
          <Image
            src={pair.mobile.src}
            alt={pair.mobile.alt}
            width={pair.mobile.width}
            height={pair.mobile.height}
            sizes={sizes.mobile}
            className={styles.screen}
            {...loading}
          />
        </div>
      </div>
      <figcaption className={styles.caption}>{pair.caption}</figcaption>
    </figure>
  );
}
