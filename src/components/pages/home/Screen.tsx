import Image from 'next/image';
import { type CSSProperties } from 'react';

import { cx } from '@/lib/utils/cx';
import { type HomeScreenshot } from '@/types/pages/home';

import styles from './Screen.module.css';

export interface ScreenProps {
  shot: HomeScreenshot;
  /** Rendered width of the whole frame from 768px up. */
  width: string;
  /** Show the crop on phones only; the whole screen from 768px up. */
  cropOnPhonesOnly?: boolean;
  /** For the largest image on screen when the page opens: preloaded at high priority. */
  lcp?: boolean;
  /** `sizes` below 768px. Defaults to the width the crop needs. */
  phoneSizes?: string;
  className?: string;
}

const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

/** A real screenshot, cropped to a legible detail inside a box that reserves its height. */
export function Screen({ shot, width, cropOnPhonesOnly, lcp, phoneSizes, className }: ScreenProps) {
  const { crop, phoneCrop } = shot;
  const zoom = shot.width / crop.width;
  const phoneWidth = phoneSizes ?? `${Math.round(zoom * 100)}vw`;

  const sizes = phoneCrop
    ? `(max-width: 639px) ${Math.round((shot.width / phoneCrop.width) * 100)}vw, (max-width: 767px) ${phoneWidth}, ${width}`
    : `(max-width: 767px) ${phoneWidth}, ${width}`;

  return (
    <div
      className={cx(
        styles.frame,
        cropOnPhonesOnly && styles.phonesOnly,
        phoneCrop && styles.hasPhoneCrop,
        className,
      )}
      style={
        {
          '--crop-ratio': `${crop.width} / ${crop.height}`,
          '--full-ratio': `${shot.width} / ${shot.height}`,
          '--crop-size': percent(zoom),
          '--crop-x': percent(-crop.x / crop.width),
          '--crop-y': percent(-crop.y / crop.height),
          ...(phoneCrop && {
            '--phone-ratio': `${phoneCrop.width} / ${phoneCrop.height}`,
            '--phone-size': percent(shot.width / phoneCrop.width),
            '--phone-x': percent(-phoneCrop.x / phoneCrop.width),
            '--phone-y': percent(-phoneCrop.y / phoneCrop.height),
          }),
        } as CSSProperties
      }
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        preload={lcp}
        fetchPriority={lcp ? 'high' : 'auto'}
        className={styles.image}
      />
    </div>
  );
}
