import Image from 'next/image';

import { type CaseStudy } from '@/types/content';

import styles from './Figure.module.css';

export interface FigureProps {
  shot: CaseStudy['screenshots'][number];
  preload?: boolean;
}

/**
 * A screenshot with its caption and a link to the full-size file. On phones the frame scrolls
 * sideways, so interface text stays readable without cropping.
 */
export function Figure({ shot, preload }: FigureProps) {
  return (
    <figure className={styles.figure}>
      <div
        className={styles.frame}
        tabIndex={0}
        role="group"
        aria-label={`Screenshot: ${shot.caption}`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          preload={preload}
          sizes="(min-width: 1200px) 1120px, (min-width: 768px) 100vw, 720px"
          className={styles.shot}
        />
      </div>
      <figcaption className={styles.caption}>
        <span>{shot.caption}</span>
        <a href={shot.src} target="_blank" rel="noopener noreferrer" className={styles.full}>
          View full size
          <span className="visually-hidden">: {shot.caption} (opens in a new tab)</span>
        </a>
        <span className={styles.hint}>Swipe the screenshot sideways to see all of it.</span>
      </figcaption>
    </figure>
  );
}
