import { type ReactNode } from 'react';

import { DevicePair } from '@/components/patterns/DevicePair';
import { Screenshot } from '@/components/patterns/Screenshot';
import { type CaseStudy } from '@/types/content';
import { type ScreenshotCrop } from '@/types/pages/lane-d';

import styles from './Figure.module.css';

type Shot = CaseStudy['screenshots'][number];

export interface FigureProps {
  shot: Shot;
  priority?: boolean;
  /** The region shown on phones. Without one the whole screenshot shows. */
  crop?: ScreenshotCrop;
  /** The phone view of the same page: shown beside the desktop view, and alone on phones. */
  mobile?: Shot | Omit<Shot, 'caption'>;
  /** Address for the browser bar; needed with `mobile`. */
  domain?: string;
  /** Rendered width from 768px up. */
  sizes?: string;
}

const FULL_WIDTH = '(min-width: 1280px) 1136px, 92vw';

function Caption({ shot, children }: { shot: Shot; children?: ReactNode }) {
  return (
    <figcaption className={styles.caption}>
      <span>
        {children}
        {shot.caption}
      </span>
      <a href={shot.src} target="_blank" rel="noopener noreferrer" className={styles.full}>
        View full size
        <span className="visually-hidden">: {shot.caption} (opens in a new tab)</span>
      </a>
    </figcaption>
  );
}

/**
 * A screenshot with its caption and a link to the full-size file. On phones it shows a real phone
 * view or one complete region at a readable size, never the whole desktop screen shrunk.
 */
export function Figure({
  shot,
  priority,
  crop,
  mobile,
  domain = '',
  sizes = FULL_WIDTH,
}: FigureProps) {
  /* `keep` ends the large view above content the capture cuts through. */
  const wide = crop?.keep ? { x: 0, y: 0, width: shot.width, height: crop.keep } : undefined;

  return (
    <figure className={styles.figure}>
      {mobile ? (
        <>
          <div className={styles.pair}>
            <DevicePair
              desktop={shot}
              mobile={mobile}
              domain={domain}
              priority={priority}
              sizes={{ desktop: sizes, mobile: '(min-width: 1280px) 320px, 28vw' }}
            />
          </div>
          <div className={styles.phoneOnly}>
            <Screenshot shot={mobile} sizes="1px" />
          </div>
        </>
      ) : (
        <Screenshot
          shot={{ ...shot, crop: wide, phoneCrop: crop }}
          sizes={sizes}
          priority={priority}
        />
      )}
      <Caption shot={shot} />
    </figure>
  );
}
