import { Play } from 'lucide-react';

import { type HomeContent } from '@/types/home';

import styles from './DemoPlayer.module.css';

export interface DemoPlayerProps {
  content: HomeContent['demo']['video'];
}

/**
 * The 16:9 demo player. Set `video.src` in the content to play the final video natively.
 * Until then this is a blank placeholder: the play mark is decorative and the note says so,
 * so nothing looks playable that is not.
 */
export function DemoPlayer({ content }: DemoPlayerProps) {
  if (content.src) {
    return (
      <div className={styles.frame}>
        <video
          className={styles.video}
          controls
          playsInline
          preload="metadata"
          poster={content.poster}
          src={content.src}
          aria-label={content.label}
        />
      </div>
    );
  }

  return (
    <div
      className={styles.frame}
      role="img"
      aria-label={`${content.label}: ${content.placeholderNote}`}
    >
      <span className={styles.play} aria-hidden="true">
        <Play width="1em" height="1em" fill="currentColor" />
      </span>
      <p className={styles.note} aria-hidden="true">
        {content.placeholderNote}
      </p>
    </div>
  );
}
