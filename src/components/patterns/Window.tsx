import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './Window.module.css';

export interface WindowProps {
  /** Mono title in the top bar; for `browser`, the site's address. */
  title: ReactNode;
  /** Short tag on the right of the bar, e.g. a tool name or "Example". */
  tool?: string;
  variant?: 'app' | 'browser' | 'phone';
  /** Body padding is on for `app` and off otherwise, so screens and built pages run to the edges. */
  flush?: boolean;
  children: ReactNode;
  className?: string;
}

/** Window frame (light even on the night band) for chats, calendars, logs, screens and built pages. */
export function Window({
  title,
  tool,
  variant = 'app',
  flush = variant !== 'app',
  children,
  className,
}: WindowProps) {
  return (
    <div className={cx('on-light', styles.window, styles[variant], className)}>
      <div className={styles.bar}>
        {variant === 'browser' && (
          <span className={styles.dots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}
        <span className={cx('mono', styles.title)}>{title}</span>
        {tool && <span className={cx('mono', styles.tool)}>{tool}</span>}
      </div>
      <div className={cx(styles.body, flush && styles.flush)}>{children}</div>
    </div>
  );
}
