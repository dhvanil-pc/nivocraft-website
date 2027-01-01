import { cx } from '@/lib/utils/cx';
import { type SitePreviewContent } from '@/types/sections';

import styles from './SitePreview.module.css';

export interface SitePreviewProps {
  site: SitePreviewContent;
  /** The phone version drops the browser bar and stacks everything. */
  device?: 'desktop' | 'phone';
  className?: string;
}

/** Example website, drawn in code. One image to assistive technology, never real links. */
export function SitePreview({ site, device = 'desktop', className }: SitePreviewProps) {
  const phone = device === 'phone';
  return (
    <div
      className={cx(styles.frame, phone && styles.phone, className)}
      role="img"
      aria-label={`Example ${phone ? 'phone ' : ''}website for ${site.brand}: “${site.title}”`}
    >
      <div aria-hidden="true">
        {!phone && (
          <div className={styles.bar}>
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.address}>{site.domain}</span>
          </div>
        )}
        <div className={styles.nav}>
          <b className={styles.brand}>{site.brand}</b>
          {phone ? (
            <span className={styles.burger}>
              <i />
              <i />
            </span>
          ) : (
            site.nav.map((item) => (
              <span key={item} className={styles.navItem}>
                {item}
              </span>
            ))
          )}
        </div>
        <div
          className={cx(
            styles.hero,
            site.art === 'med-spa' && styles.flat,
            site.form && !phone && styles.withForm,
          )}
        >
          <div className={styles.copy}>
            <b className={styles.title}>{site.title}</b>
            <span className={styles.text}>{site.text}</span>
            {(!site.form || phone) && <span className={styles.button}>{site.button}</span>}
          </div>
          {site.form && !phone && (
            <div className={styles.form}>
              <b>{site.form.title}</b>
              {site.form.fields.map((field) => (
                <span key={field} className={styles.field}>
                  {field}
                </span>
              ))}
              <span className={styles.button}>{site.form.button}</span>
            </div>
          )}
        </div>
        {site.tiles && !phone && (
          <div className={styles.tiles}>
            {site.tiles.map((tile) => (
              <span key={tile} className={styles.tile}>
                {tile}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
