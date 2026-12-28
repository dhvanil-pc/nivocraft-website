import { cx } from '@/lib/utils/cx';

import styles from './HouseScene.module.css';

export interface HouseSceneProps {
  time?: 'night' | 'day';
  /** Describe the scene when it carries meaning; leave out when it is decoration. */
  label?: string;
  className?: string;
}

/**
 * Original illustration of a home service visit: a house with an outdoor AC unit and a service
 * van. At night, one upstairs room glows warm. Colors come from the scene tokens.
 */
export function HouseScene({ time = 'night', label, className }: HouseSceneProps) {
  const night = time === 'night';
  return (
    <svg
      viewBox="0 0 640 560"
      preserveAspectRatio="xMidYMax slice"
      className={cx(styles.scene, night ? styles.night : styles.day, className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <rect width="640" height="560" className={styles.sky} />
      {night ? (
        <g className={styles.star}>
          <circle cx="92" cy="86" r="2" />
          <circle cx="176" cy="48" r="1.6" />
          <circle cx="262" cy="104" r="1.6" />
          <circle cx="418" cy="58" r="2" />
          <circle cx="596" cy="150" r="1.6" />
          <circle cx="38" cy="176" r="1.6" />
          <path d="M548 62a34 34 0 1 0 26 56 28 28 0 0 1-26-56Z" />
        </g>
      ) : (
        <g className={styles.cloud}>
          <path d="M60 118h108a22 22 0 0 0 2-44 34 34 0 0 0-64-8 26 26 0 0 0-46 52Z" />
          <path d="M470 86h92a18 18 0 0 0 0-36 28 28 0 0 0-52-6 21 21 0 0 0-40 42Z" />
        </g>
      )}
      <path d="M0 380c90-52 190-58 300-26s230 20 340-32v238H0Z" className={styles.hill} />

      {/* House */}
      <path d="M150 226h250v218H150Z" className={styles.wall} />
      <path d="M400 306h92v138h-92Z" className={styles.wallShade} />
      <path d="M122 232 275 118l153 114Z" className={styles.roof} />
      <path d="M392 306h116l-20-38h-88Z" className={styles.roof} />
      <path d="M338 128h28v46l-28-20Z" className={styles.roof} />

      {/* Upstairs: the warm room */}
      <rect x="244" y="190" width="62" height="58" rx="4" className={styles.trim} />
      <rect x="250" y="196" width="50" height="46" rx="2" className={styles.windowHot} />
      <path d="M275 196v46M250 219h50" className={styles.mullion} />

      {/* Downstairs */}
      <rect x="172" y="300" width="70" height="66" rx="4" className={styles.trim} />
      <rect x="178" y="306" width="58" height="54" rx="2" className={styles.windowLit} />
      <path d="M207 306v54M178 333h58" className={styles.mullion} />
      <rect x="318" y="300" width="60" height="66" rx="4" className={styles.trim} />
      <rect x="324" y="306" width="48" height="54" rx="2" className={styles.window} />
      <path d="M348 306v54M324 333h48" className={styles.mullion} />
      <rect x="256" y="318" width="48" height="126" rx="4" className={styles.door} />
      <circle cx="295" cy="384" r="3" className={styles.lampFill} />
      <rect x="312" y="282" width="8" height="14" rx="3" className={styles.lampFill} />
      <rect x="418" y="336" width="56" height="108" rx="3" className={styles.trim} />
      <path d="M418 360h56M418 384h56M418 408h56" className={styles.panelLine} />

      <path d="M0 444h640v116H0Z" className={styles.ground} />
      <path d="M238 444h84l46 116H188Z" className={styles.path} />

      {/* Outdoor AC unit */}
      <g>
        <rect x="70" y="456" width="96" height="10" rx="3" className={styles.metalDark} />
        <rect x="76" y="376" width="84" height="82" rx="8" className={styles.metal} />
        <circle cx="118" cy="412" r="27" className={styles.metalDark} />
        <circle cx="118" cy="412" r="21" className={styles.fanWell} />
        <path
          d="M118 412c-2-10 4-18 11-18 2 9-3 16-11 18Zm0 0c10-2 18 4 18 11-9 2-16-3-18-11Zm0 0c2 10-4 18-11 18-2-9 3-16 11-18Zm0 0c-10 2-18-4-18-11 9-2 16 3 18 11Z"
          className={styles.fan}
        />
        <path d="M88 446h60M88 451h60" className={styles.vent} />
      </g>

      {/* Service van */}
      <g>
        <path
          d="M420 414a12 12 0 0 1 12-12h110c8 0 15 3 20 9l30 36h14a12 12 0 0 1 12 12v40H420Z"
          className={styles.van}
        />
        <path d="M534 414h10c4 0 8 2 11 5l24 28h-45Z" className={styles.vanGlass} />
        <path d="M420 466h198v12H420Z" className={styles.vanStripe} />
        <path
          d="M436 394h92M446 394v8M518 394v8M458 390v8M474 390v8M490 390v8M506 390v8"
          className={styles.ladder}
        />
        <rect x="608" y="466" width="10" height="12" rx="2" className={styles.lampFill} />
        <circle cx="462" cy="500" r="20" className={styles.tire} />
        <circle cx="462" cy="500" r="9" className={styles.metal} />
        <circle cx="574" cy="500" r="20" className={styles.tire} />
        <circle cx="574" cy="500" r="9" className={styles.metal} />
      </g>
    </svg>
  );
}
