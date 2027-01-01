'use client';

import { type ReactNode, useEffect, useState } from 'react';

import styles from './Offerings.module.css';

export interface OfferingIndexProps {
  label: string;
  items: { id: string; name: string; icon: ReactNode }[];
}

/** Jump list of the offerings on this page. On large screens it follows along and marks the one being read. */
export function OfferingIndex({ label, items }: OfferingIndexProps) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    // Current is the last offering whose top has passed the reading line, so a jump in either
    // direction lands on the right one.
    function sync() {
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id;
      for (const { id } of items) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(current);
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [items]);

  return (
    <nav aria-label={label} className={styles.index}>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
              {item.icon}
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
