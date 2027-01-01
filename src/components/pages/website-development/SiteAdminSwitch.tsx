'use client';

import { type KeyboardEvent, useRef, useState } from 'react';

import { Screenshot } from '@/components/patterns/Screenshot';
import { type SiteView } from '@/types/pages/services';

import styles from './SiteAdminSwitch.module.css';

/**
 * Tabs between the public site and the owner's panel. Both are in the HTML; without scripts
 * they show one after the other (see the `scripting: none` rule).
 */
export function SiteAdminSwitch({ label, views }: { label: string; views: SiteView[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const last = views.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className={styles.tabs}>
        {views.map((view, index) => (
          <button
            key={view.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`view-tab-${view.id}`}
            aria-controls={`view-panel-${view.id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            className={styles.tab}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
          >
            {view.tab}
          </button>
        ))}
      </div>

      {views.map((view, index) => (
        <div
          key={view.id}
          role="tabpanel"
          id={`view-panel-${view.id}`}
          aria-labelledby={`view-tab-${view.id}`}
          hidden={selected !== index}
          tabIndex={0}
          className={styles.panel}
        >
          <figure className={styles.figure}>
            <p className={styles.fallbackLabel}>{view.tab}</p>
            <Screenshot
              shot={{
                ...view.image,
                crop: { x: 0, y: 0, width: view.image.width, height: view.visibleHeight },
                phoneCrop: view.phoneCrop,
              }}
              sizes="(min-width: 1024px) 960px, 92vw"
            />
            <figcaption>{view.caption}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}
