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
    // An offering is current once it reaches the band just below the header.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    for (const { id } of items) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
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
