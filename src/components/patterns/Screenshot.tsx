import Image, { getImageProps } from 'next/image';
import { type CSSProperties } from 'react';

import { cx } from '@/lib/utils/cx';
import { type ImageAsset } from '@/types/content';

import { EnlargeDialog } from './EnlargeDialog';

import styles from './Screenshot.module.css';

/** A region of the image, in its own pixels. */
export interface Crop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ScreenshotProps {
  /**
   * `crop` shows a legible detail; `phoneCrop` a tighter one below 640px. `mobile` is a real phone
   * capture used instead below 640px, and `phoneCrop` is then measured on it.
   */
  shot: ImageAsset & { crop?: Crop; phoneCrop?: Crop; mobile?: ImageAsset };
  /** Rendered width of the frame from 768px up, as a `sizes` value. */
  sizes: string;
  /** For the largest image on screen when the page opens. */
  priority?: boolean;
  /** Label of a button that opens the whole screenshot in a dialog, e.g. "View full screen". */
  enlargeLabel?: string;
  className?: string;
}

const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

/** A real screenshot, optionally cropped, in a box that reserves its height. */
export function Screenshot({ shot, sizes, priority, enlargeLabel, className }: ScreenshotProps) {
  const crop = shot.crop ?? { x: 0, y: 0, width: shot.width, height: shot.height };
  const { mobile } = shot;
  const phoneSource = mobile ?? shot;
  const phone =
    shot.phoneCrop ?? (mobile ? { x: 0, y: 0, width: mobile.width, height: mobile.height } : crop);
  const vars = (name: string, region: Crop, sourceWidth: number) => ({
    [`--${name}-ratio`]: `${region.width} / ${region.height}`,
    [`--${name}-size`]: percent(sourceWidth / region.width),
    [`--${name}-x`]: percent(-region.x / region.width),
    [`--${name}-y`]: percent(-region.y / region.height),
  });
  const phoneWidth = Math.round((phoneSource.width / phone.width) * 100);
  const midWidth = Math.round((shot.width / crop.width) * 100);

  const imageProps = {
    src: shot.src,
    alt: shot.alt,
    width: shot.width,
    height: shot.height,
    sizes: `(max-width: 639px) ${phoneWidth}vw, (max-width: 767px) ${midWidth}vw, ${sizes}`,
    fetchPriority: priority ? ('high' as const) : ('auto' as const),
    className: styles.image,
  };
  let image = <Image {...imageProps} alt={shot.alt} preload={priority} />;
  if (mobile) {
    // Art direction: the browser downloads only the capture that matches the screen.
    const { props } = getImageProps(imageProps);
    const { props: small } = getImageProps({
      ...imageProps,
      src: mobile.src,
      width: mobile.width,
      height: mobile.height,
      sizes: `${phoneWidth}vw`,
    });
    image = (
      <picture>
        <source media="(max-width: 639px)" srcSet={small.srcSet} sizes={small.sizes} />
        <img {...props} alt={shot.alt} />
      </picture>
    );
  }

  return (
    <div className={cx(styles.screenshot, className)}>
      <div
        className={styles.frame}
        style={
          {
            ...vars('crop', crop, shot.width),
            ...vars('phone', phone, phoneSource.width),
          } as CSSProperties
        }
      >
        {image}
      </div>
      {enlargeLabel && (
        <EnlargeDialog
          label={enlargeLabel}
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
        />
      )}
    </div>
  );
}
