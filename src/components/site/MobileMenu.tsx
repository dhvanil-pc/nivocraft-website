'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { type CtaContent } from '@/types/content';
import { type SiteNavItem } from '@/content/site/nav';

import styles from './MobileMenu.module.css';

/** Small-screen menu: one button, one panel with every link. Closes on Escape and on navigation. */
export function MobileMenu({ items, cta }: { items: SiteNavItem[]; cta: CtaContent }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const button = useRef<HTMLButtonElement>(null);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    // Keep the keyboard and screen readers inside the menu while it covers the page.
    const behind = document.querySelectorAll<HTMLElement>('.site > main, .site > footer');
    for (const element of behind) element.inert = true;
    document.querySelector<HTMLElement>('#mobile-menu a')?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    }
    const wide = window.matchMedia('(min-width: 64rem)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      root.style.overflow = previous;
      for (const element of behind) element.inert = false;
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <div className={styles.root}>
      <button
        ref={button}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.bars} aria-hidden="true" data-open={open || undefined} />
        <span className={styles.toggleText}>Menu</span>
      </button>
      <div id="mobile-menu" className={`tone-ink ${styles.panel}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.top} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {item.children && (
                  <ul className={styles.sub}>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={styles.subLink}
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a
            href={cta.href}
            className={styles.cta}
            data-booking
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            {cta.label}
          </a>
          <p className={styles.note}>20 minutes on video. No cost, no obligation.</p>
        </nav>
      </div>
    </div>
  );
}
