'use client';

import { CircleX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Window } from '@/components/patterns/Window';

import { type ChallengesContent } from '@/types/sections';

import styles from './ChallengeNote.module.css';

/** When each step appears, in ms after the card first shows. */
const STEP_AT = [0, 1000, 2000, 3000, 4000];
const COUNT_MS = 900;
const WAIT_PATTERN = /^(\d+) hr (\d+) min$/;

function formatWait(minutes: number): string {
  return `${Math.floor(minutes / 60)} hr ${String(minutes % 60).padStart(2, '0')} min`;
}

export interface ChallengeNoteProps {
  content: ChallengesContent['note'];
}

/**
 * The same inquiry as the hero, from the patient's side: sent at night, no reply, gone by
 * morning. Every line is in the page from the start, so nothing moves when one appears. It
 * plays once when the card is on screen and keeps the finished conversation. Reduced motion
 * and no scripts get the finished conversation from CSS alone.
 */
export function ChallengeNote({ content }: ChallengeNoteProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  // 0 = nothing yet, 1 = inquiry, 2 = status, 3 = wait, 4 = reply, 5 = banner.
  const [step, setStep] = useState(0);
  // Minutes shown while counting; null shows the final text.
  const [counted, setCounted] = useState<number | null>(null);
  const waiting = step >= 3;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        STEP_AT.forEach((at, index) => {
          timers.push(window.setTimeout(() => setStep(index + 1), 500 + at));
        });
      },
      { threshold: 0.7 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  // The count-up starts with the wait line and ends on the exact final text.
  useEffect(() => {
    // Starts with the wait line and keeps running while later steps appear.
    if (!waiting) return;
    const match = WAIT_PATTERN.exec(content.wait);
    if (!match) return;
    const total = Number(match[1]) * 60 + Number(match[2]);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / COUNT_MS, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCounted(progress < 1 ? Math.round(total * eased) : null);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [waiting, content.wait]);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="Illustrative example: an inquiry left unanswered overnight"
    >
      <Window title={content.label} tool={content.disclosure} flush>
        <div className={styles.note}>
          <div className={styles.thread}>
            <div className={styles.message} data-shown={step >= 1}>
              <p className={styles.stamp}>{content.time}</p>
              <p className={styles.bubble}>{content.question}</p>
            </div>
            <p className={styles.delivery} data-shown={step >= 2}>
              {content.status}
            </p>

            <p className={styles.divider} data-shown={step >= 3}>
              <span className={styles.wait}>
                {/* The final text sizes the line; the counting text sits on top of it. */}
                <span className={styles.waitFinal}>{content.wait}</span>
                <span className={styles.waitCount} aria-hidden="true">
                  {counted === null ? content.wait : formatWait(counted)}
                </span>
              </span>{' '}
              {content.waitSuffix}
            </p>

            <div className={styles.message} data-shown={step >= 4}>
              <p className={styles.stamp}>{content.replyTime}</p>
              <p className={styles.bubble}>{content.reply}</p>
            </div>
          </div>

          <p className={styles.outcome} data-shown={step >= 5}>
            <CircleX aria-hidden="true" width={16} height={16} />
            {content.outcome}
          </p>
        </div>
      </Window>
    </div>
  );
}
