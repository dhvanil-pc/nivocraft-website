'use client';

import Image from 'next/image';
import { type CSSProperties, useEffect, useRef, useState } from 'react';

import { BRAND } from '@/config/brand';
import { SITE } from '@/config/site';
import { cx } from '@/lib/utils/cx';
import { type HomeContent } from '@/types/home';

import styles from './AutomationHub.module.css';

type Hub = HomeContent['finalCta']['hub'];

export interface AutomationHubProps {
  hub: Hub;
}

/** Position in the sequence: each card and its line light up in turn. */
const order = (index: number) => ({ '--order': index }) as CSSProperties;

function ToolCard({ tool, index }: { tool: Hub['tools'][number]; index: number }) {
  return (
    <div className={styles.card} style={order(index)}>
      <Image src={tool.icon} alt="" width={40} height={40} className={styles.icon} />
      <span>
        <b className={styles.name}>{tool.name}</b>
        <span className={styles.detail}>{tool.detail}</span>
      </span>
    </div>
  );
}

const LINE_TOP = 'M42 0C42 26 62 40 100 40';
const LINE_BOTTOM = 'M42 100C42 74 62 60 100 60';

/** Two lines between the hub and the cards above and below it. Stretches to fit its space. */
function Lines({ top, bottom, mirrored }: { top: number; bottom: number; mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cx(styles.lines, mirrored && styles.mirrored)}
    >
      {[
        { path: LINE_TOP, end: 'M42 0h0', index: top },
        { path: LINE_BOTTOM, end: 'M42 100h0', index: bottom },
      ].map(({ path, end, index }) => (
        <g key={index}>
          <path d={path} className={styles.lineLit} style={order(index)} />
          <path d={path} className={styles.line} />
          <path d={end} className={styles.lineEnd} />
        </g>
      ))}
    </svg>
  );
}

function Arc({ bottom }: { bottom?: boolean }) {
  return (
    <svg viewBox="0 0 200 30" className={cx(styles.arc, bottom && styles.arcBottom)}>
      <path d="M6 28C50 2 150 2 194 28" className={styles.arcLine} />
      <path d="M119 4.5l7.5 5.200-8.300 3.800" className={styles.arcArrow} />
    </svg>
  );
}

/**
 * NivoCraft at the center of the four tools it connects. The cards light up in order, only
 * while on screen. Without scripts or with reduced motion the picture is complete and still.
 */
export function AutomationHub({ hub }: AutomationHubProps) {
  const visualRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState<boolean>();

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    observer.observe(visual);
    return () => observer.disconnect();
  }, []);

  const [inquiry, booking, reminder, record] = hub.tools;

  return (
    <div
      ref={visualRef}
      className={styles.visual}
      data-playing={onScreen}
      role="img"
      aria-label={hub.description}
    >
      <Arc />
      <ToolCard tool={inquiry} index={0} />
      <ToolCard tool={booking} index={1} />
      <div className={styles.center}>
        <Lines top={0} bottom={2} />
        <div className={styles.hub}>
          <Image
            src={BRAND.iconRound.src}
            alt=""
            width={BRAND.iconRound.width}
            height={BRAND.iconRound.height}
            className={styles.hubLogo}
          />
          <b className={styles.hubName}>{SITE.name}</b>
          <span className={styles.hubLabel}>{hub.label}</span>
        </div>
        <Lines top={1} bottom={3} mirrored />
      </div>
      <ToolCard tool={reminder} index={2} />
      <ToolCard tool={record} index={3} />
      <Arc bottom />
    </div>
  );
}
