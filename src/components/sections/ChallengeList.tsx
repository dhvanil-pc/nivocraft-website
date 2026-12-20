'use client';

import {
  CalendarClock,
  CalendarX,
  Headset,
  Hourglass,
  MessageCircleOff,
  Moon,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useId, useState } from 'react';

import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { cx } from '@/lib/utils/cx';
import { slugify } from '@/lib/utils/slugify';
import { type HomeContent } from '@/types/home';

import styles from './Challenges.module.css';

const ICONS: Record<string, LucideIcon> = {
  Moon,
  Hourglass,
  MessageCircleOff,
  CalendarX,
  CalendarClock,
  Headset,
};

/** Items shown before the mobile toggle; desktop always shows every item. */
const MOBILE_VISIBLE_COUNT = 4;

/** Anchor id for a challenge card; Solutions links to these ids. */
export function challengeId(title: string): string {
  return `challenge-${slugify(title)}`;
}

export interface ChallengeListProps {
  items: HomeContent['challenges']['items'];
  toggle: HomeContent['challenges']['toggle'];
}

/**
 * Six operational gaps. On mobile only the first four show until the reader expands the list.
 * Client leaf: it holds only the expanded state of the mobile toggle.
 */
export function ChallengeList({ items, toggle }: ChallengeListProps) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  // A "Solves" link to a challenge hidden on mobile should reveal it before scrolling.
  useEffect(() => {
    function revealHashTarget() {
      const hash = window.location.hash.slice(1);
      if (items.slice(MOBILE_VISIBLE_COUNT).some((item) => challengeId(item.title) === hash)) {
        setExpanded(true);
        // Expanding changes the layout after the browser scrolled, so scroll to the card again.
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ block: 'start' });
        });
      }
    }
    revealHashTarget();
    window.addEventListener('hashchange', revealHashTarget);
    return () => window.removeEventListener('hashchange', revealHashTarget);
  }, [items]);

  return (
    <>
      <ul id={listId} className={cx(styles.list, expanded && styles.expanded)}>
        {items.map((item, index) => {
          const Icon = ICONS[item.icon];
          return (
            <Reveal
              as="li"
              key={item.title}
              id={challengeId(item.title)}
              delay={staggerDelay(index)}
              className={cx(styles.item, index >= MOBILE_VISIBLE_COUNT && styles.extra)}
            >
              <span className={styles.iconWrap} aria-hidden="true">
                {Icon && <Icon width={24} height={24} />}
              </span>
              <div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemText}>{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? toggle.hide : toggle.show}
      </button>
    </>
  );
}
