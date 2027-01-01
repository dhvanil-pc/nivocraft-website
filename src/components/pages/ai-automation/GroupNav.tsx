'use client';

import { useEffect, useState } from 'react';

import styles from './OfferingExplorer.module.css';

/** Sticky jump bar for the offering groups. Marks the group being read. */
export function GroupNav({ label, groups }: { label: string; groups: [string, string][] }) {
  const [active, setActive] = useState<string>();
  const ids = groups.map(([id]) => id).join(' ');

  useEffect(() => {
    // A group is current while it crosses the band just below the header.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: '-30% 0px -65% 0px' },
    );
    for (const id of ids.split(' ')) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  return (
    <nav aria-label={label} className={styles.bar}>
      <ul>
        {groups.map(([id, name]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
