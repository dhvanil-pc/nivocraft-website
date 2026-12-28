import { type ReactNode } from 'react';

import { type SitePreviewContent } from '@/types/sections';

import { HouseScene } from './HouseScene';
import styles from './Scenes.module.css';

type DrawnArt = Exclude<SitePreviewContent['art'], 'med-spa'>;

const frame = {
  viewBox: '0 0 640 400',
  preserveAspectRatio: 'xMaxYMax slice',
  className: styles.scene,
  'aria-hidden': true,
  focusable: false,
} as const;

/** A planted front yard: path, clipped shrubs, tree and flower bed. */
function Garden() {
  return (
    <svg {...frame}>
      <rect width="640" height="400" className={styles.sky} />
      <circle cx="560" cy="70" r="30" className={styles.sun} />
      <path d="M0 210c120-50 250-40 360-6s200 20 280-20v216H0Z" className={styles.hill} />
      <path d="M0 268c160-30 330-30 640 0v132H0Z" className={styles.lawn} />
      <path
        d="M430 400c-20-46 70-60 40-96-14-16-60-18-52-38h26c6 14 62 14 78 36 26 36-34 58-14 98Z"
        className={styles.stone}
      />
      <path
        d="M572 142c34 0 58 26 58 58 0 30-24 52-58 52s-58-22-58-52c0-32 24-58 58-58Z"
        className={styles.leafDark}
      />
      <path
        d="M590 160c18 6 28 20 28 40 0 24-18 40-42 42 22-20 28-50 14-82Z"
        className={styles.leaf}
      />
      <path d="M566 236h12v60h-12Z" className={styles.trunk} />
      <circle cx="380" cy="272" r="30" className={styles.leafDark} />
      <circle cx="340" cy="282" r="22" className={styles.leaf} />
      <path d="M536 300h96v40h-96Z" className={styles.leafDark} />
      <path d="M536 300h96v12h-96Z" className={styles.leaf} />
      {[300, 326, 352, 378, 404].map((x, index) => (
        <g key={x}>
          <path d={`M${x} 350v-22`} className={styles.stem} />
          <circle cx={x} cy={324} r="8" className={index % 2 ? styles.bloomWarm : styles.bloom} />
        </g>
      ))}
      <path d="M284 346h138a10 10 0 0 1 0 20H284a10 10 0 0 1 0-20Z" className={styles.soil} />
    </svg>
  );
}

/** A kitchen faucet over a full sink, against tile. */
function Faucet() {
  return (
    <svg {...frame}>
      <rect width="640" height="400" className={styles.tileWall} />
      <path
        d="M0 60h640M0 130h640M0 200h640M60 0v60M180 0v60M300 0v60M420 0v60M540 0v60M120 60v70M240 60v70M360 60v70M480 60v70M600 60v70M60 130v70M180 130v70M300 130v70M420 130v70M540 130v70M120 200v80M240 200v80M360 200v80M480 200v80M600 200v80"
        className={styles.grout}
      />
      <path d="M0 280h640v120H0Z" className={styles.counter} />
      <path d="M330 292h270v62a26 26 0 0 1-26 26H356a26 26 0 0 1-26-26Z" className={styles.basin} />
      <path d="M344 322h242v30a18 18 0 0 1-18 18H362a18 18 0 0 1-18-18Z" className={styles.water} />
      <path d="M528 288V150a52 52 0 0 0-104 0v24" className={styles.pipe} />
      <path d="M528 288V150a52 52 0 0 0-104 0v24" className={styles.pipeShine} />
      <path d="M408 170h32v18h-32Z" className={styles.metalDark} />
      <path d="M418 188h12v136h-12Z" className={styles.water} />
      <rect x="502" y="276" width="52" height="16" rx="6" className={styles.metalDark} />
      <path d="M534 226h50a8 8 0 0 1 0 16h-50Z" className={styles.metalDark} />
      <ellipse cx="424" cy="324" rx="26" ry="5" className={styles.ripple} />
    </svg>
  );
}

/** An outdoor AC unit up close, with spring shrubs. */
function AcUnit() {
  return (
    <svg {...frame}>
      <rect width="640" height="400" className={styles.sky} />
      <path d="M0 0h640v250H0Z" className={styles.siding} />
      <path d="M0 50h640M0 100h640M0 150h640M0 200h640" className={styles.sidingLine} />
      <path d="M0 250h640v150H0Z" className={styles.lawn} />
      <circle cx="150" cy="266" r="46" className={styles.leafDark} />
      <circle cx="206" cy="282" r="32" className={styles.leaf} />
      <rect x="292" y="330" width="260" height="20" rx="5" className={styles.stone} />
      <rect x="304" y="90" width="236" height="246" rx="16" className={styles.metal} />
      <path
        d="M304 106a16 16 0 0 1 16-16h204a16 16 0 0 1 16 16v14H304Z"
        className={styles.metalDark}
      />
      <circle cx="422" cy="222" r="82" className={styles.metalDark} />
      <circle cx="422" cy="222" r="70" className={styles.well} />
      <path
        d="M422 222c-6-32 12-58 36-58 6 30-10 52-36 58Zm0 0c32-6 58 12 58 36-30 6-52-10-58-36Zm0 0c6 32-12 58-36 58-6-30 10-52 36-58Zm0 0c-32 6-58-12-58-36 30-6 52 10 58 36Z"
        className={styles.metal}
      />
      <circle cx="422" cy="222" r="11" className={styles.metalDark} />
      <circle cx="600" cy="300" r="42" className={styles.leaf} />
      <path d="M540 190h30v-90h70" className={styles.line} />
    </svg>
  );
}

/** A small storefront with an awning and a lit window. */
function Storefront() {
  return (
    <svg {...frame}>
      <rect width="640" height="400" className={styles.sky} />
      <path d="M0 90h250v250H0Z" className={styles.neighbor} />
      <path
        d="M30 130h44v56H30ZM100 130h44v56h-44ZM170 130h44v56h-44ZM30 218h44v56H30ZM100 218h44v56h-44ZM170 218h44v56h-44Z"
        className={styles.glass}
      />
      <path d="M250 50h390v290H250Z" className={styles.shop} />
      <path d="M250 50h390v18H250Z" className={styles.metalDark} />
      <rect x="282" y="166" width="196" height="144" rx="4" className={styles.trim} />
      <rect x="290" y="174" width="180" height="128" rx="2" className={styles.lit} />
      <path
        d="M316 302v-34h34v34ZM372 302v-54h22v54ZM416 302v-26h32v26Z"
        className={styles.leafDark}
      />
      <circle cx="333" cy="256" r="16" className={styles.leaf} />
      <circle cx="383" cy="236" r="15" className={styles.leaf} />
      <rect x="510" y="152" width="92" height="188" rx="4" className={styles.trim} />
      <rect x="520" y="162" width="72" height="116" rx="2" className={styles.glass} />
      <path d="M582 290v24" className={styles.line} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
        <path
          key={index}
          d={`M${262 + index * 46} 96h46v40a23 23 0 0 1-46 0Z`}
          className={index % 2 ? styles.awningLight : styles.awning}
        />
      ))}
      <path d="M0 340h640v60H0Z" className={styles.stone} />
    </svg>
  );
}

const SCENES: Record<DrawnArt, () => ReactNode> = {
  hvac: () => <HouseScene time="night" />,
  house: () => <HouseScene time="day" />,
  garden: Garden,
  plumbing: Faucet,
  'ac-unit': AcUnit,
  storefront: Storefront,
};

/** Original artwork for the example websites. Decorative: the preview itself carries the label. */
export function PreviewScene({ art }: { art: DrawnArt }) {
  const Scene = SCENES[art];
  return <Scene />;
}
