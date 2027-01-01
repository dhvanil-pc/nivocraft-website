'use client';

import { type ReactNode, useEffect, useRef } from 'react';

/** Marks the rail entry being read. Without scripts or with reduced motion every dot stays ink. */
export function RailObserver({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...list.querySelectorAll<HTMLElement>(':scope > [data-rail-item]')];
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (!entered) return;
        for (const item of items) item.toggleAttribute('data-active', item === entered.target);
      },
      // A thin band a little above the middle of the screen: one entry is in it at a time.
      { rootMargin: '-40% 0px -55% 0px' },
    );
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
