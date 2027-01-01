'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { Wordmark } from '@/components/brand/Wordmark';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { cx } from '@/lib/utils/cx';
import { type CtaContent, type LinkItem } from '@/types/content';

import styles from './SiteHeader.module.css';

export interface HeaderBarProps {
  items: LinkItem[];
  cta: CtaContent;
  /** Shorter label for small screens. */
  shortCta: string;
}

const MENU_ID = 'site-menu';
/** Scroll distance (px) after which the short booking button appears on small screens. */
const COMPACT_SCROLL_OFFSET = 100;

/**
 * A mouse click leaves the link focused, and Chrome shows its focus ring at the next key press
 * (an arrow key to scroll, for example). Keyboard activation has detail 0 and keeps focus.
 */
function releaseMouseFocus(event: MouseEvent<HTMLElement>) {
  if (event.detail > 0) event.currentTarget.blur();
}

/** Sticky header with direct links from 1024px and a full-screen menu below it. */
export function HeaderBar({ items, cta, shortCta }: HeaderBarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // The header outlives page changes, so the browser's Back button must close the menu too.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0);
      setPast(window.scrollY > COMPACT_SCROLL_OFFSET);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.querySelector<HTMLElement>(`#${MENU_ID} a`)?.focus();
    // Keep the keyboard and screen readers out of the page behind the menu.
    const behind = document.querySelectorAll<HTMLElement>('main, footer');
    for (const element of behind) element.inert = true;

    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    }
    // The menu only exists on small screens: close it if the window grows past them.
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.documentElement.style.overflow = previous;
      for (const element of behind) element.inert = false;
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const links = (onClick: (event: MouseEvent<HTMLElement>) => void) =>
    items.map((item) => (
      <li key={item.href}>
        <Link
          className={styles.link}
          href={item.href}
          aria-current={pathname === item.href ? 'page' : undefined}
          data-active={pathname.startsWith(item.href) || undefined}
          onClick={onClick}
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <nav aria-label="Main" className={cx('container', styles.bar)}>
        <Link
          href={ROUTES.home}
          className={styles.brand}
          aria-label="NivoCraft home"
          onClick={(event) => {
            releaseMouseFocus(event);
            closeMenu();
          }}
        >
          <Wordmark />
        </Link>

        <ul className={styles.links}>{links(releaseMouseFocus)}</ul>

        <Button href={cta.href} size="sm" className={styles.cta}>
          {cta.label}
        </Button>
        {/* Small screens: the full button is in the menu, so a short one follows the scroll. */}
        {past && !menuOpen && (
          <Button href={cta.href} size="sm" className={styles.ctaCompact}>
            {shortCta}
          </Button>
        )}

        <button
          ref={triggerRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? (
            <X aria-hidden="true" width={24} height={24} />
          ) : (
            <Menu aria-hidden="true" width={24} height={24} />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div id={MENU_ID} className={styles.menu}>
          <ul className={styles.menuList}>{links(closeMenu)}</ul>
          <div className={styles.menuCta} onClick={closeMenu}>
            <Button href={cta.href} size="large" className={styles.menuButtonCta}>
              {cta.label}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
