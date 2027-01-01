import Image from 'next/image';
import { isValidElement, type ReactElement } from 'react';

import { cx } from '@/lib/utils/cx';
import { type ImageAsset } from '@/types/content';

import { Window } from './Window';

import styles from './DevicePair.module.css';

export interface DevicePairProps {
  /** A screenshot, or HTML-built example content. */
  desktop: ImageAsset | ReactElement;
  /** Optional: without it only the browser window renders. */
  mobile?: ImageAsset | ReactElement;
  /** Address shown in the browser bar. */
  domain: string;
  /** Visible label such as "Example website". */
  caption?: string;
  /** For images on screen when the page opens. */
  priority?: boolean;
  sizes?: { desktop: string; mobile: string };
  className?: string;
}

const HALF_COLUMN = {
  desktop: '(min-width: 1280px) 560px, (min-width: 1024px) 44vw, 92vw',
  mobile: '(min-width: 1280px) 170px, (min-width: 1024px) 14vw, 30vw',
};

/** A website in a browser window, with its phone view in front of it. */
export function DevicePair({
  desktop,
  mobile,
  domain,
  caption,
  priority,
  sizes = HALF_COLUMN,
  className,
}: DevicePairProps) {
  const screen = (content: ImageAsset | ReactElement, size: string) =>
    isValidElement(content) ? (
      content
    ) : (
      <Image
        src={content.src}
        alt={content.alt}
        width={content.width}
        height={content.height}
        sizes={size}
        className={styles.screen}
        {...(priority ? ({ preload: true, fetchPriority: 'high' } as const) : {})}
      />
    );

  return (
    <figure className={cx(styles.pair, className)}>
      <div className={cx(styles.stage, Boolean(mobile) && styles.withPhone)}>
        <Window variant="browser" title={domain} className={styles.browser}>
          {screen(desktop, sizes.desktop)}
        </Window>
        {mobile && (
          <div className={cx('on-light', styles.phone)}>{screen(mobile, sizes.mobile)}</div>
        )}
      </div>
      {caption && <figcaption className={cx('mono', styles.caption)}>{caption}</figcaption>}
    </figure>
  );
}
