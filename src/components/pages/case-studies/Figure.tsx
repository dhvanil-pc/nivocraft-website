import Image from 'next/image';
import { type CSSProperties } from 'react';

import { cx } from '@/lib/utils/cx';
import { type CaseStudy } from '@/types/content';
import { type ScreenshotCrop } from '@/types/pages/lane-d';

import styles from './Figure.module.css';

export interface FigureProps {
  shot: CaseStudy['screenshots'][number];
  preload?: boolean;
  /** The region shown on phones. Without one the whole screenshot shows. */
  crop?: ScreenshotCrop;
}

/** Places the phone crop: the image is scaled up and shifted inside a box of the crop's shape. */
function cropStyle({ width, height }: FigureProps['shot'], crop: ScreenshotCrop): CSSProperties {
  return {
    '--crop-ratio': `${crop.width} / ${crop.height}`,
    '--crop-width': `${(width / crop.width) * 100}%`,
    '--crop-x': `${(-crop.x / width) * 100}%`,
    '--crop-y': `${(-crop.y / height) * 100}%`,
    ...(crop.keep && { '--keep-ratio': `${width} / ${crop.keep}` }),
  } as CSSProperties;
}

/**
 * A screenshot with its caption and a link to the full-size file. On phones it shows one
 * complete region at a readable size instead of the whole screen shrunk.
 */
export function Figure({ shot, preload, crop }: FigureProps) {
  return (
    <figure className={styles.figure}>
      <div
        className={cx(styles.frame, crop && styles.cropped, crop?.keep ? styles.trimmed : null)}
        style={crop && cropStyle(shot, crop)}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          preload={preload}
          sizes="(max-width: 767px) 300vw, (min-width: 1200px) 1120px, 100vw"
          className={styles.shot}
        />
      </div>
      <figcaption className={styles.caption}>
        <span>{shot.caption}</span>
        <a href={shot.src} target="_blank" rel="noopener noreferrer" className={styles.full}>
          View full size
          <span className="visually-hidden">: {shot.caption} (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
