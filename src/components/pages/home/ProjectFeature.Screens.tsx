'use client';

import { Maximize2, X } from 'lucide-react';
import Image from 'next/image';
import { type KeyboardEvent, type MouseEvent, useRef, useState } from 'react';

import { type HomeProjectContent } from '@/types/pages/home';

import styles from './ProjectFeature.module.css';
import { Screen } from './Screen';

export interface ProjectScreensProps {
  label: string;
  tabs: HomeProjectContent['tabs'];
  enlargeLabel: string;
}

/** Screenshot tabs (arrow keys, Home and End) with a full-size view in a native dialog. */
export function ProjectScreens({ label, tabs, enlargeLabel }: ProjectScreensProps) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const current = tabs[active];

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
    tabRefs.current[next]?.focus();
  };

  const enlarge = (event: MouseEvent<HTMLButtonElement>) => {
    trigger.current = event.currentTarget;
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <div className={styles.screens}>
      <div className={styles.tablist} role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[index] = node;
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
            <Screen shot={tab.shot} width="(min-width: 1024px) 760px, 100vw" />
            <figcaption className={styles.caption}>
              <span>{tab.shot.caption}</span>
              <button type="button" className={styles.enlarge} onClick={enlarge}>
                <Maximize2 aria-hidden="true" width={20} height={20} />
                <span className="visually-hidden">{enlargeLabel}</span>
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={`${enlargeLabel}: ${current?.label}`}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          /* Only a click on the backdrop targets the dialog itself. */
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.dialogInner}>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" width={20} height={20} />
            Close
          </button>
          {open && current && (
            /* Focusable so the keyboard can pan the screenshot on narrow screens. */
            <div className={styles.full} tabIndex={0} role="group" aria-label={current.label}>
              <Image
                src={current.shot.src}
                alt={current.shot.alt}
                width={current.shot.width}
                height={current.shot.height}
                sizes="(min-width: 1440px) 1400px, (min-width: 768px) 100vw, 768px"
              />
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
