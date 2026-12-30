import { BellRing, ClipboardList, MessageSquareText, PhoneMissed } from 'lucide-react';
import { useId } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './art.module.css';

/*
 * The site's illustration set. Everything is built from one shape, the folded ribbon of the
 * NivoCraft mark: two flat tones, one slant, square-cut folds. Drawings are decorative, so they are
 * hidden from assistive technology, and they are plain server-rendered SVG with no script.
 */

const INK = '#06202a';
const MINT = '#3bf0d0';
const TEAL = '#0a9c8b';
const BLUE = '#2b55f5';
const SUN = '#ffc93c';
const CORAL = '#ff8466';
const SKY = '#cfe1ff';
const WHITE = '#ffffff';

interface ArtProps {
  className?: string;
}

/* One fold, in its own units: over the peak, down, under the valley. The rising limbs on either side
   continue the same line, so folds join up every 300 units. */
const STRIP = 'M40 90C64 47 96 47 120 90L190 216C214 259 246 259 270 216';
const LIMB_IN = 'M-30 216 40 90';

/** Missed call, text sent, details saved, person alerted: the four steps of the hero workflow. */
export const HERO_TOKENS = [
  { Icon: PhoneMissed, fill: CORAL },
  { Icon: MessageSquareText, fill: WHITE },
  { Icon: ClipboardList, fill: WHITE },
  { Icon: BellRing, fill: SUN },
];

/** The long ribbon under the home page headline. One fold sits above each workflow step. */
export function HeroRibbon({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 1200 296" aria-hidden="true" className={className}>
      {/* Two spare folds on each side carry the ribbon off the edge of wide screens. */}
      {[-2, -1, 0, 1, 2, 3, 4, 5].map((index) => (
        <g key={index} transform={`translate(${index * 300} 0)`} fill="none" strokeWidth="58">
          <path
            d={LIMB_IN}
            stroke={TEAL}
            pathLength={1}
            className={styles.draw}
            style={{ animationDelay: `${Math.max(index, 0) * 320}ms` }}
          />
          <path
            d={STRIP}
            stroke={MINT}
            pathLength={1}
            className={styles.draw}
            style={{ animationDelay: `${Math.max(index, 0) * 320 + 110}ms` }}
          />
        </g>
      ))}
      {HERO_TOKENS.map(({ Icon, fill }, index) => (
        <g
          key={index}
          className={styles.token}
          style={{ animationDelay: `${index * 320 + 500}ms` }}
        >
          <circle cx={80 + index * 300} cy="60" r="38" fill={fill} />
          <Icon x={62 + index * 300} y="42" width="36" height="36" color={INK} strokeWidth={2.25} />
        </g>
      ))}
    </svg>
  );
}

/** A large cropped ribbon for page intros without their own drawing. Colors come from the tone. */
export function CornerRibbon({ className }: ArtProps) {
  return (
    <svg
      viewBox="-20 30 350 246"
      aria-hidden="true"
      className={className}
      fill="none"
      strokeWidth="62"
    >
      <path d="M-240 594 40 90" style={{ stroke: 'var(--art-b)' }} />
      <path d={STRIP} style={{ stroke: 'var(--art-a)' }} />
      <path d="M270 216 550 -288" style={{ stroke: 'var(--art-b)' }} />
    </svg>
  );
}

/** AI automation: a message goes in, a booking comes out. */
export function AutomationArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 520 420" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="58" transform="translate(112 74) scale(1.12)">
        <path d="M-72 292 40 90" stroke={TEAL} />
        <path d={STRIP} stroke={INK} />
        <path d="M270 216 494 -188" stroke={TEAL} />
      </g>
      {/* Incoming message */}
      <g className={styles.bob}>
        <path
          d="M28 40h232a18 18 0 0 1 18 18v74a18 18 0 0 1-18 18H92l-40 34v-34H28a18 18 0 0 1-18-18V58a18 18 0 0 1 18-18Z"
          fill={WHITE}
        />
        <path d="M38 78h196M38 108h132" stroke={INK} strokeWidth="12" />
      </g>
      {/* Booked day */}
      <g>
        <rect x="318" y="34" width="176" height="164" rx="18" fill={INK} />
        <path d="M318 82h176v98a18 18 0 0 1-18 18H336a18 18 0 0 1-18-18Z" fill={WHITE} />
        <path d="M356 20v32M456 20v32" stroke={INK} strokeWidth="12" />
        <g fill={SKY}>
          <rect x="336" y="98" width="30" height="24" />
          <rect x="374" y="98" width="30" height="24" />
          <rect x="412" y="98" width="30" height="24" />
          <rect x="450" y="98" width="30" height="24" />
          <rect x="336" y="130" width="30" height="24" />
          <rect x="412" y="130" width="30" height="24" />
          <rect x="450" y="130" width="30" height="24" />
          <rect x="336" y="162" width="30" height="24" />
          <rect x="374" y="162" width="30" height="24" />
        </g>
        <rect x="368" y="124" width="42" height="36" fill={CORAL} />
        <path d="m378 142 8 8 15-17" fill="none" stroke={INK} strokeWidth="6" />
      </g>
      {/* A person takes over when it matters */}
      <g>
        <circle cx="236" cy="340" r="44" fill={SUN} />
        <circle cx="236" cy="328" r="13" fill={INK} />
        <path d="M210 366c4-18 14-26 26-26s22 8 26 26Z" fill={INK} />
      </g>
    </svg>
  );
}

/** Website development: one page on a desktop and on a phone. */
export function WebsiteArt({ className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 520 420" aria-hidden="true" className={className}>
      <defs>
        <clipPath id={`${id}-screen`}>
          <path d="M20 84h400v156H20z" />
        </clipPath>
        <clipPath id={`${id}-phone`}>
          <path d="M364 196h128v112H364z" />
        </clipPath>
      </defs>
      <rect x="20" y="36" width="400" height="330" rx="18" fill={WHITE} />
      <path d="M20 84V54a18 18 0 0 1 18-18h364a18 18 0 0 1 18 18v30Z" fill={INK} />
      <path d="M44 60h62" stroke={MINT} strokeWidth="12" />
      <path d="M248 60h34M298 60h34" stroke={WHITE} strokeWidth="6" />
      <rect x="350" y="50" width="52" height="20" rx="5" fill={SUN} />
      <path d="M20 84h400v156H20z" fill={SKY} />
      <g clipPath={`url(#${id}-screen)`} fill="none" strokeWidth="50">
        <g transform="translate(206 62)">
          <path d="M-30 216 40 90" stroke={BLUE} />
          <path d={STRIP} stroke={CORAL} />
        </g>
      </g>
      <path d="M46 122h150M46 146h112" stroke={INK} strokeWidth="15" />
      <rect x="46" y="178" width="96" height="30" rx="7" fill={INK} />
      <g fill={SKY}>
        <rect x="46" y="264" width="102" height="76" />
        <rect x="162" y="264" width="102" height="76" />
        <rect x="278" y="264" width="102" height="76" />
      </g>
      <path d="M58 322h62M174 322h62M290 322h40" stroke={INK} strokeWidth="7" />
      {/* Phone */}
      <g className={styles.rise}>
        <rect x="352" y="150" width="152" height="258" rx="24" fill={INK} />
        <path d="M364 176h128v206a10 10 0 0 1-10 10H374a10 10 0 0 1-10-10Z" fill={WHITE} />
        <path d="M364 196h128v112H364z" fill={SUN} />
        <g clipPath={`url(#${id}-phone)`} fill="none" strokeWidth="46">
          <g transform="translate(410 218) scale(0.62)">
            <path d="M-30 216 40 90" stroke={INK} />
            <path d={STRIP} stroke={BLUE} />
          </g>
        </g>
        <path d="M376 214h70M376 228h46" stroke={INK} strokeWidth="8" />
        <rect x="376" y="322" width="104" height="26" rx="7" fill={CORAL} />
        <path d="M400 335h56" stroke={INK} strokeWidth="6" />
        <path d="M376 366h104M376 380h64" stroke={SKY} strokeWidth="7" />
      </g>
    </svg>
  );
}

/** AI consulting: several routes, one of them worth taking, written down. */
export function ConsultingArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 520 420" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="54">
        {/* Routes that stop */}
        <path d="M120 306C200 306 196 374 262 374H316" stroke={WHITE} />
        <path d="M352 347v54" stroke={INK} strokeWidth="14" />
        <path d="M280 306H436" stroke={WHITE} />
        <path d="M472 279v54" stroke={INK} strokeWidth="14" />
        {/* The route worth taking */}
        <path d="M-20 306H236C292 306 314 292 336 256L372 197" stroke={INK} />
        <path d="M371 199 452 67" stroke={BLUE} />
      </g>
      <path d="M494 95 408 41 488 8Z" fill={BLUE} />
      {/* The written review */}
      <g className={styles.bob}>
        <path d="M44 34h150l54 54v150H44Z" fill={WHITE} />
        <path d="M194 34v54h54Z" fill={CORAL} />
        <path d="M66 72h92" stroke={INK} strokeWidth="14" />
        <g strokeWidth="14">
          <path d="M66 118h152" stroke={SKY} />
          <path d="M66 118h122" stroke={BLUE} />
          <path d="M66 150h152" stroke={SKY} />
          <path d="M66 150h84" stroke={BLUE} />
          <path d="M66 182h152" stroke={SKY} />
          <path d="M66 182h40" stroke={BLUE} />
        </g>
        <path d="M66 212h96" stroke={INK} strokeWidth="7" />
      </g>
    </svg>
  );
}

/** HVAC: warm air goes in, cool air comes out. */
export function HvacArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 560 340" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="44">
        <path d="M-20 250 60 250C104 250 112 206 150 206" stroke={CORAL} />
      </g>
      <path d="M150 340V150L330 28l180 122v190Z" fill={WHITE} />
      <path d="M122 168 330 26l208 142" fill="none" stroke={INK} strokeWidth="24" />
      <rect x="218" y="136" width="62" height="58" fill={SKY} stroke={INK} strokeWidth="10" />
      <rect x="380" y="136" width="62" height="58" fill={SUN} stroke={INK} strokeWidth="10" />
      <path d="M300 340V236h62v104Z" fill={INK} />
      <g fill="none" strokeWidth="26" className={styles.flow}>
        <path d="M172 232C200 232 204 264 232 264S266 232 290 232" stroke={BLUE} />
        <path d="M372 232C398 232 404 264 430 264S464 232 490 232" stroke={BLUE} />
      </g>
      <g>
        <rect x="24" y="196" width="104" height="112" rx="10" fill={INK} />
        <circle cx="76" cy="252" r="36" fill={SKY} />
        <path
          d="M76 252 76 220A32 32 0 0 1 104 236ZM76 252 104 268A32 32 0 0 1 76 284ZM76 252 48 268A32 32 0 0 1 48 236Z"
          fill={INK}
        />
      </g>
      <path d="M0 326h560" stroke={INK} strokeWidth="28" />
    </svg>
  );
}

/** Med spas: ribbon petals and a treatment-room mirror. */
export function MedSpaArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 560 340" aria-hidden="true" className={className}>
      <path d="M0 326h560" stroke={INK} strokeWidth="28" />
      {/* Mirror */}
      <path d="M96 312V170a94 94 0 0 1 188 0v142Z" fill={WHITE} stroke={INK} strokeWidth="18" />
      <path d="M128 256 214 118M168 280 250 148" stroke={SKY} strokeWidth="22" />
      {/* Vase and stems */}
      <path d="M356 222h112l-18 90h-76Z" fill={INK} />
      <g fill="none" strokeWidth="30">
        <path d="M396 224C396 168 372 150 344 128" stroke={TEAL} />
        <path d="M430 224C430 168 452 154 486 136" stroke={TEAL} />
      </g>
      <g>
        <path d="M412 224V128" stroke={TEAL} strokeWidth="18" />
        <path d="M412 134C372 118 366 70 412 34 458 70 452 118 412 134Z" fill={CORAL} />
        <path d="M412 134C392 108 392 72 412 34 432 72 432 108 412 134Z" fill={WHITE} />
      </g>
      <path d="M344 142C306 140 288 112 296 78 332 78 354 104 344 142Z" fill={SUN} />
      <path d="M486 150C478 114 496 86 532 82 540 118 522 146 486 150Z" fill={SUN} />
    </svg>
  );
}

/** Ribbon behind the founder's portrait. */
export function PortraitRibbon({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 20 310 300"
      aria-hidden="true"
      className={cx(styles.portraitRibbon, className)}
      fill="none"
      strokeWidth="58"
    >
      <path d="M-90 324 40 90" style={{ stroke: 'var(--art-b)' }} />
      <path d={STRIP} style={{ stroke: 'var(--art-a)' }} />
      <path d="M270 216 340 90" style={{ stroke: 'var(--art-b)' }} />
    </svg>
  );
}
