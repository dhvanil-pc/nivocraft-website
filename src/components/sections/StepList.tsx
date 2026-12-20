'use client';

import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';

export interface StepListProps {
  children: ReactNode;
  className?: string;
}

/**
 * Ordered list that marks itself as playing when it scrolls into view, so its steps can light up
 * in order. It plays again on the next visit, and stops once the visitor points at a step.
 */
export function StepList({ children, className }: StepListProps) {
  const ref = useRef<HTMLOListElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.intersectionRatio >= 0.6) setPlaying(true);
        else if (!entry.isIntersecting) setPlaying(false);
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Scrolling under a still mouse also sends move events, so only real movement counts.
  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && (event.movementX || event.movementY)) setPlaying(false);
  };

  return (
    <ol
      ref={ref}
      className={className}
      data-playing={playing || undefined}
      onPointerMove={handlePointerMove}
    >
      {children}
    </ol>
  );
}
