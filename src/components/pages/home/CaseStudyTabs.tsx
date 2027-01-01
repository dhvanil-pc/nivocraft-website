'use client';

import { type KeyboardEvent, type ReactNode, useRef, useState } from 'react';

import styles from './CaseStudyTabs.module.css';

export interface CaseStudyTabsProps {
  label: string;
  tabs: { id: string; label: string; panel: ReactNode }[];
}

/** Screenshot tabs: arrow keys, Home and End. Without scripts every panel is listed. */
export function CaseStudyTabs({ label, tabs }: CaseStudyTabsProps) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const next = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className={styles.tabs}>
      <div className={styles.list} role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`work-tab-${tab.id}`}
            aria-controls={`work-panel-${tab.id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={styles.panels}>
        {tabs.map((tab, index) => (
          <figure
            key={tab.id}
            id={`work-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`work-tab-${tab.id}`}
            className={styles.panel}
            data-active={index === active}
          >
            {tab.panel}
          </figure>
        ))}
      </div>
    </div>
  );
}
