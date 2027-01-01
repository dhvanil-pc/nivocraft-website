'use client';

import Image from 'next/image';
import { type CSSProperties, type KeyboardEvent, useRef, useState } from 'react';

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
            <div
              className={styles.screen}
              style={
                {
                  '--shown': view.visibleHeight,
                  '--x': view.phoneCrop.x,
                  '--y': view.phoneCrop.y,
                  '--w': view.phoneCrop.width,
                  '--h': view.phoneCrop.height,
                } as CSSProperties
              }
            >
              <Image
                src={view.image.src}
                alt={view.image.alt}
                width={view.image.width}
                height={view.image.height}
                sizes="(max-width: 639px) 360vw, (max-width: 1200px) 92vw, 1120px"
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
              />
            </div>
            <figcaption>{view.caption}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}
