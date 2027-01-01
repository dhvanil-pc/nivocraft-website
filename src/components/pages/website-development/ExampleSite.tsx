import { Window } from '@/components/patterns/Window';
import { type WebsitePage } from '@/types/pages/services';

import styles from './ExampleSite.module.css';

/** Hero artifact: a made-up business website built in HTML, read as one image. */
export function ExampleSite({
  site,
  compact,
}: {
  site: WebsitePage['example'];
  /** Drops the menu and tiles, for a small preview elsewhere. */
  compact?: boolean;
}) {
  return (
    <figure className={styles.figure}>
      <Window variant="browser" title={site.domain}>
        <div
          className={compact ? `${styles.site} ${styles.compact}` : styles.site}
          role="img"
          aria-label={`Example website for ${site.brand}: “${site.title}”`}
        >
          <div className={styles.nav} aria-hidden="true">
            <b>{site.brand}</b>
            {site.nav.map((item) => (
              <span key={item} className={styles.navItem}>
                {item}
              </span>
            ))}
          </div>
          <div className={styles.hero} aria-hidden="true">
            <b className={styles.title}>{site.title}</b>
            <span>{site.text}</span>
            <span className={styles.button}>{site.button}</span>
          </div>
          <div className={styles.tiles} aria-hidden="true">
            {site.tiles.map((tile) => (
              <span key={tile}>{tile}</span>
            ))}
          </div>
        </div>
      </Window>
      <figcaption className={`mono ${styles.caption}`}>{site.caption}</figcaption>
    </figure>
  );
}
