'use client';

import { useEffect, useState } from 'react';

import styles from './OfferingExplorer.module.css';

/** Sticky jump bar for the offering groups. Marks the group being read. */
export function GroupNav({ label, groups }: { label: string; groups: [string, string][] }) {
  const ids = groups.map(([id]) => id).join(' ');
  const [active, setActive] = useState(groups[0]?.[0]);

  useEffect(() => {
    // Current is the last group whose top has passed a line below the header and this bar.
    const update = () => {
      const line = Math.max(160, window.innerHeight * 0.3);
      const list = ids.split(' ');
      const passed = list.filter((id) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= line;
      });
      setActive(passed.at(-1) ?? list[0]);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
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
