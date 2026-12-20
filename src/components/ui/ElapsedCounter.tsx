'use client';

import { useEffect, useRef } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './ElapsedCounter.module.css';

export interface ElapsedCounterProps {
  /** Final text, such as "10 hr 43 min". Anything else is shown as plain text. */
  value: string;
  durationMs?: number;
  delayMs?: number;
  className?: string;
}

const PATTERN = /^(\d+) hr (\d+) min$/;

function format(minutes: number, hourDigits: number): string {
  const hours = String(Math.floor(minutes / 60)).padStart(hourDigits, '0');
  const rest = String(minutes % 60).padStart(2, '0');
  return `${hours} hr ${rest} min`;
}

/**
 * Counts an elapsed time up to its final value the first time it scrolls into view.
 * The final text is rendered on the server, reserved by a hidden copy so the width never
 * changes, and is the only text read aloud. Reduced motion and elements already on screen
 * at load keep the final value with no animation.
 */
export function ElapsedCounter({
  value,
  durationMs = 1400,
  delayMs = 250,
  className,
}: ElapsedCounterProps) {
  const visual = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = visual.current;
    const match = PATTERN.exec(value);
    if (!element || !match) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    const total = Number(match[1]) * 60 + Number(match[2]);
    const hourDigits = match[1]!.length;
    let frame = 0;
    let timer = 0;
    element.textContent = format(0, hourDigits);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / durationMs);
            const eased = 1 - (1 - progress) ** 3;
            element.textContent = format(Math.round(total * eased), hourDigits);
            if (progress < 1) frame = requestAnimationFrame(tick);
            else element.textContent = value;
          };
          frame = requestAnimationFrame(tick);
        }, delayMs);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value, durationMs, delayMs]);

  return (
    <span className={cx(styles.counter, className)}>
      <span className={styles.ghost} aria-hidden="true">
        {value}
      </span>
      <span ref={visual} className={styles.visual} aria-hidden="true">
        {value}
      </span>
      <span className={styles.srOnly}>{value}</span>
    </span>
  );
}
