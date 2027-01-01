'use client';

import {
  type KeyboardEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import styles from './ViewSwitch.module.css';

export interface ViewSwitchProps {
  /** Accessible name of the tab list. */
  label: string;
  views: { label: string; content: ReactNode }[];
}

/**
 * Tabs over server-rendered views. Every view is in the HTML: before hydration, and without
 * scripts, they are stacked; afterwards one shows at a time. Nothing switches by itself.
 */
export function ViewSwitch({ label, views }: ViewSwitchProps) {
  const [selected, setSelected] = useState(0);
  // False on the server and during hydration, true once the tabs can respond.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(event: KeyboardEvent, index: number) {
    const last = views.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setSelected(target);
    tabs.current[target]?.focus();
  }

  return (
    <div>
      {ready && (
        <div role="tablist" aria-label={label} className={styles.tabs}>
          {views.map((view, index) => (
            <button
              key={view.label}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1}
              className={styles.tab}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {view.label}
            </button>
          ))}
        </div>
      )}
      {views.map((view, index) => (
        <div
          key={view.label}
          id={`${id}-panel-${index}`}
          role={ready ? 'tabpanel' : undefined}
          aria-labelledby={ready ? `${id}-tab-${index}` : undefined}
          hidden={ready && index !== selected}
          className={styles.panel}
        >
          {view.content}
        </div>
      ))}
    </div>
  );
}
