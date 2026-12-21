'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { BRAND } from '@/config/brand';
import { cx } from '@/lib/utils/cx';
import { Button } from '@/components/ui/Button';
import { type CtaContent, type LinkItem } from '@/types/content';

import styles from './SiteHeader.module.css';

export interface SiteHeaderProps {
  items: LinkItem[];
  cta: CtaContent;
}

const MENU_ID = 'site-menu';
/** Scroll distance (px) after which the navbar shrinks and gains its shadow. */
const COMPACT_SCROLL_OFFSET = 100;

/**
 * A mouse click leaves the link focused, and Chrome shows its focus ring at the next key press
 * (an arrow key to scroll, for example). Keyboard activation has detail 0 and keeps focus.
 */
function releaseMouseFocus(event: MouseEvent<HTMLAnchorElement>) {
  if (event.detail > 0) event.currentTarget.blur();
}

/**
 * Floating dark header. Client leaf only: it tracks scroll position and the open mobile menu.
 * Escape closes the menu and returns focus to its trigger; body scroll is locked while open.
 */
export function SiteHeader({ items, cta }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > COMPACT_SCROLL_OFFSET);
      let current: string | null = null;
      for (const item of items) {
        const id = item.href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 120) current = item.href;
      }
      setActiveHref(current);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.querySelector<HTMLAnchorElement>(`#${MENU_ID} a`)?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={styles.header}>
      <nav
        aria-label="Main"
        className={cx(
          styles.bar,
          scrolled && styles.barScrolled,
          scrolled && !open && styles.barCompact,
        )}
      >
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="NivoCraft home"
            onClick={releaseMouseFocus}
          >
            <Image
              src={BRAND.logoHorizontalDark.src}
              alt=""
              width={BRAND.logoHorizontalDark.width}
              height={BRAND.logoHorizontalDark.height}
              className={styles.logo}
              priority
            />
          </Link>

          <ul className={styles.links}>
            {items.map((item) => (
              <li key={item.href}>
                <a
                  className={styles.link}
                  href={item.href}
                  aria-current={activeHref === item.href ? 'location' : undefined}
                  onClick={releaseMouseFocus}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <Button href={cta.href} variant="outline" tone="dark" size="sm" className={styles.cta}>
            {cta.label}
          </Button>

          <button
            ref={triggerRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" width={24} height={24} />
            ) : (
              <Menu aria-hidden="true" width={24} height={24} />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div className={styles.scrim} aria-hidden="true" onClick={closeMenu} />
          <div id={MENU_ID} className={styles.drawer}>
            <ul className={styles.drawerList}>
              {items.map((item) => (
                <li key={item.href}>
                  <a className={styles.drawerLink} href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.drawerCta} onClick={closeMenu}>
              <Button href={cta.href} variant="primary" tone="dark" className={styles.drawerButton}>
                {cta.label}
              </Button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
