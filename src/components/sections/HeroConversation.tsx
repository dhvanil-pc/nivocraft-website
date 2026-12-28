'use client';

import { Moon, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { cx } from '@/lib/utils/cx';
import { type HeroContent } from '@/types/sections';

import styles from './HeroConversation.module.css';

/** When each step appears, in ms after the card first shows: inquiry, typing, reply, confirm, booking. */
const STEP_AT = [0, 1000, 2000, 3000, 4000];
/** Short pause so the card's own entrance finishes before the first message. */
const START_DELAY = 700;

export interface HeroConversationProps {
  content: HeroContent['notification'];
}

/**
 * The booking journey in five beats. Every message is in the page from the start, so nothing
 * moves when one appears; steps only change opacity and a small slide. It plays once when
 * the card is on screen and keeps the finished conversation. Reduced motion shows it finished.
 * Without scripts, CSS shows the finished conversation too.
 */
export function HeroConversation({ content }: HeroConversationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  // 0 = nothing yet, 1 = inquiry, 2 = typing, 3 = reply, 4 = confirmation, 5 = booked.
  const [step, setStep] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Reduced motion needs no steps: the stylesheet shows the finished conversation.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const play = () => {
      STEP_AT.forEach((at, index) => {
        timers.push(window.setTimeout(() => setStep(index + 1), START_DELAY + at));
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          play();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.card}
      role="group"
      aria-label="Example booking conversation"
    >
      <div className={styles.header}>
        <p className={styles.context}>
          <Moon aria-hidden="true" width={15} height={15} />
          {content.context}
        </p>
        <span className={styles.label}>{content.label}</span>
      </div>

      <div className={styles.thread}>
        <p className={cx(styles.message, styles.patient)} data-shown={step >= 1}>
          {content.question}
        </p>

        <div className={styles.aiRow}>
          <span className={styles.aiMark} aria-hidden="true">
            <Sparkles width={12} height={12} />
          </span>
          <div className={styles.aiSlot}>
            <span className={styles.typing} data-shown={step === 2} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p className={cx(styles.message, styles.ai)} data-shown={step >= 3}>
              {content.reply}
            </p>
          </div>
        </div>

        <p className={cx(styles.message, styles.patient)} data-shown={step >= 4}>
          {content.confirmation}
        </p>
      </div>

      <div className={styles.outcome} data-shown={step >= 5}>
        <span className={styles.check} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <div>
          <p className={styles.outcomeTitle}>{content.outcome}</p>
          <p className={styles.outcomeDetail}>
            {content.detail.split(' · ').map((part, index) => (
              <span key={part}>
                {index > 0 && <span className={styles.sr}> · </span>}
                {part}
              </span>
            ))}
          </p>
        </div>
      </div>
      <p className={styles.footer} data-shown={step >= 5}>
        {content.footer}
      </p>
    </div>
  );
}
