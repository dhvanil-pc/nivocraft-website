'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

import { Button } from '@/components/ui/Button';
import { BRAND } from '@/config/brand';
import { ROUTES } from '@/config/routes';
import { cx } from '@/lib/utils/cx';
import { slugify } from '@/lib/utils/slugify';
import { type CtaContent, type LinkItem, type NavColumn, type NavMenu } from '@/types/content';

import styles from './SiteHeader.module.css';

export type HeaderMenu = Omit<NavMenu, 'columns'> & {
  columns: (Omit<NavColumn, 'links'> & {
    links: (LinkItem & { icon: ReactNode; description?: string })[];
  })[];
};
export type HeaderItem = LinkItem | HeaderMenu;

export interface HeaderBarProps {
  items: HeaderItem[];
  cta: CtaContent;
  /** Shorter label for small screens. */
  shortCta: string;
}

const MENU_ID = 'site-menu';
/** Scroll distance (px) after which the navbar shrinks and gains its shadow. */
const COMPACT_SCROLL_OFFSET = 100;
/** Forgives a short slip of the mouse between a menu button and its panel. */
const HOVER_CLOSE_DELAY = 160;

const isMenu = (item: HeaderItem): item is HeaderMenu => 'columns' in item;

/**
 * A mouse click leaves the link focused, and Chrome shows its focus ring at the next key press
 * (an arrow key to scroll, for example). Keyboard activation has detail 0 and keeps focus.
 */
function releaseMouseFocus(event: MouseEvent<HTMLElement>) {
  if (event.detail > 0) event.currentTarget.blur();
}

/**
 * Sticky dark header with dropdown menus on large screens and an accordion drawer below 1024px.
 * Menus are disclosure buttons: they open on click, Enter, Space or mouse hover, and close on
 * Escape, on a click elsewhere, when focus leaves or when a link is chosen.
 */
export function HeaderBar({ items, cta, shortCta }: HeaderBarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);

  // The header outlives page changes, so the browser's Back button must close open menus too.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawerOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > COMPACT_SCROLL_OFFSET);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.querySelector<HTMLElement>(`#${MENU_ID} summary, #${MENU_ID} a`)?.focus();
    // Keep the keyboard and screen readers out of the page behind the drawer.
    const behind = document.querySelectorAll<HTMLElement>('main, footer');
    for (const element of behind) element.inert = true;

    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setDrawerOpen(false);
      triggerRef.current?.focus();
    }
    // The drawer only exists on small screens: close it if the window grows past them.
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.documentElement.style.overflow = previous;
      for (const element of behind) element.inert = false;
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!openMenu) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      const button = document.getElementById(`menu-button-${slugify(openMenu!)}`);
      if (button?.parentElement?.contains(document.activeElement)) button.focus();
      setOpenMenu(null);
    }
    function onPointerDown(event: globalThis.PointerEvent) {
      if (!(event.target as Element).closest('[data-menu]')) setOpenMenu(null);
    }
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openMenu]);

  function onMenuEnter(event: PointerEvent, label: string) {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  }

  function onMenuLeave(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), HOVER_CLOSE_DELAY);
  }

  function onMenuBlur(event: FocusEvent, label: string) {
    const next = event.relatedTarget;
    if (!next || event.currentTarget.contains(next)) return;
    setOpenMenu((current) => (current === label ? null : current));
  }

  function chooseLink(event: MouseEvent<HTMLElement>) {
    window.clearTimeout(closeTimer.current);
    releaseMouseFocus(event);
    setOpenMenu(null);
  }

  const closeDrawer = () => setDrawerOpen(false);
  const current = (href: string) => (pathname === href ? 'page' : undefined);

  return (
    <header className={styles.header}>
      <nav
        aria-label="Main"
        className={cx(
          styles.bar,
          scrolled && styles.barScrolled,
          scrolled && !drawerOpen && styles.barCompact,
        )}
      >
        <div className={styles.inner}>
          <Link
            href={ROUTES.home}
            className={styles.brand}
            aria-label="NivoCraft home"
            onClick={(event) => {
              releaseMouseFocus(event);
              closeDrawer();
            }}
          >
            <Image
              src={BRAND.logoHorizontalDark.src}
              alt=""
              width={BRAND.logoHorizontalDark.width}
              height={BRAND.logoHorizontalDark.height}
              sizes="190px"
              className={styles.logo}
              priority
            />
          </Link>

          <ul className={styles.links}>
            {items.map((item) => {
              if (!isMenu(item)) {
                return (
                  <li key={item.label}>
                    <Link
                      className={styles.link}
                      href={item.href}
                      aria-current={current(item.href)}
                      data-active={pathname.startsWith(item.href) || undefined}
                      onClick={releaseMouseFocus}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const id = slugify(item.label);
              const open = openMenu === item.label;
              return (
                <li
                  key={item.label}
                  className={styles.menuItem}
                  data-menu
                  onPointerEnter={(event) => onMenuEnter(event, item.label)}
                  onPointerLeave={onMenuLeave}
                  onBlur={(event) => onMenuBlur(event, item.label)}
                >
                  <button
                    type="button"
                    id={`menu-button-${id}`}
                    className={styles.link}
                    aria-expanded={open}
                    aria-controls={`menu-${id}`}
                    data-active={pathname.startsWith(item.basePath) || undefined}
                    onClick={(event) => {
                      // Hover has already opened the menu for a mouse, so a click keeps it open.
                      const byMouse = event.detail > 0 && matchMedia('(hover: hover)').matches;
                      setOpenMenu(open && !byMouse ? null : item.label);
                    }}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" width={16} height={16} />
                  </button>
                  <div
                    id={`menu-${id}`}
                    className={cx(
                      styles.panel,
                      item.columns.length > 1 && styles.panelWide,
                      open && styles.panelOpen,
                    )}
                  >
                    <div className={styles.panelColumns}>
                      {item.columns.map((column, index) => (
                        <div key={column.title ?? index} className={styles.panelColumn}>
                          {column.title && column.href && (
                            <Link
                              href={column.href}
                              className={styles.panelTitle}
                              aria-current={current(column.href)}
                              onClick={chooseLink}
                            >
                              {column.title}
                              <ArrowRight aria-hidden="true" width={16} height={16} />
                            </Link>
                          )}
                          <ul className={styles.panelList}>
                            {column.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className={styles.panelLink}
                                  aria-current={current(link.href)}
                                  onClick={chooseLink}
                                >
                                  <span className={styles.panelIcon}>{link.icon}</span>
                                  <span>
                                    {link.label}
                                    {link.description && (
                                      <span className={styles.panelNote}>{link.description}</span>
                                    )}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={item.footer.href}
                      className={styles.panelFooter}
                      aria-current={current(item.footer.href)}
                      onClick={chooseLink}
                    >
                      {item.footer.label}
                      <ArrowRight aria-hidden="true" width={16} height={16} />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <Button href={cta.href} variant="outline" tone="dark" size="sm" className={styles.cta}>
            {cta.label}
          </Button>
          {/* Small screens: the full button is in the drawer, so a short one follows the scroll. */}
          {scrolled && !drawerOpen && (
            <Button href={cta.href} tone="dark" size="sm" className={styles.ctaCompact}>
              {shortCta}
            </Button>
          )}

          <button
            ref={triggerRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={drawerOpen}
            aria-controls={MENU_ID}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setDrawerOpen((value) => !value)}
          >
            {drawerOpen ? (
              <X aria-hidden="true" width={24} height={24} />
            ) : (
              <Menu aria-hidden="true" width={24} height={24} />
            )}
          </button>
        </div>
      </nav>

      {drawerOpen && (
        <>
          <div className={styles.scrim} aria-hidden="true" onClick={closeDrawer} />
          <div id={MENU_ID} className={styles.drawer}>
            <ul className={styles.drawerList}>
              {items.map((item) => (
                <li key={item.label} className={styles.drawerItem}>
                  {isMenu(item) ? (
                    <details className={styles.accordion} name="site-menu">
                      <summary className={styles.drawerLink}>
                        {item.label}
                        <ChevronDown aria-hidden="true" width={20} height={20} />
                      </summary>
                      <div className={styles.accordionBody}>
                        {item.columns.map((column, index) => (
                          <div key={column.title ?? index}>
                            {column.title && column.href && (
                              <Link
                                href={column.href}
                                className={styles.drawerTitle}
                                aria-current={current(column.href)}
                                onClick={closeDrawer}
                              >
                                {column.title}
                                <ArrowRight aria-hidden="true" width={16} height={16} />
                              </Link>
                            )}
                            <ul className={styles.drawerSubList}>
                              {column.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    className={styles.drawerSubLink}
                                    aria-current={current(link.href)}
                                    onClick={closeDrawer}
                                  >
                                    {link.icon}
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link
                          href={item.footer.href}
                          className={styles.drawerFooter}
                          aria-current={current(item.footer.href)}
                          onClick={closeDrawer}
                        >
                          {item.footer.label}
                          <ArrowRight aria-hidden="true" width={16} height={16} />
                        </Link>
                      </div>
                    </details>
                  ) : (
                    <Link
                      className={styles.drawerLink}
                      href={item.href}
                      aria-current={current(item.href)}
                      onClick={closeDrawer}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className={styles.drawerCta} onClick={closeDrawer}>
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
