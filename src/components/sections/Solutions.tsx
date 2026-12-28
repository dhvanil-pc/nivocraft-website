'use client';

import {
  ArrowRightLeft,
  BellRing,
  CalendarCheck,
  CalendarClock,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { cx } from '@/lib/utils/cx';
import { solutionId } from '@/lib/utils/solution-id';
import { type SolutionsContent } from '@/types/sections';

import { challengeId } from './ChallengeList';
import { SolutionPreview } from './SolutionPreview';
import styles from './Solutions.module.css';

const ICONS: Record<string, LucideIcon> = {
  MessageCircle,
  CalendarCheck,
  RotateCcw,
  BellRing,
  CalendarClock,
  ArrowRightLeft,
};

/** Reading time per solution before the rotation moves on. */
const ROTATION_MS = 7000;

/** Scroll distance, as a share of the window height, that each solution holds the pinned view. */
const PIN_STEP_RATIO = 0.4;
/** The last solution keeps the pinned view for this share of a step before the page moves on. */
const PIN_TAIL_RATIO = 0.6;
/** Pinning needs a wide, tall screen and motion. Whether the content fits is measured as well. */
const PIN_QUERY =
  '(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)';

export interface SolutionsProps {
  content: SolutionsContent;
}

/**
 * Six automations as an accessible tablist that presents itself while nobody is interacting.
 *
 * Each solution gets the same reading time, restarted whenever rotation resumes. Selecting,
 * tapping or focusing pauses until the visitor presses Play; a moving mouse only holds the
 * rotation until it leaves. Rotation is off for
 * reduced motion. There is no live region, so automatic changes never interrupt a screen reader.
 *
 * On a large screen the section pins below the navbar and scrolling steps through the solutions;
 * the page moves on after the last one. Elsewhere it is the tab list described above.
 */
export function Solutions({ content }: SolutionsProps) {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  // Stays false on the server and for reduced motion, so the control only appears when it works.
  const [canRotate, setCanRotate] = useState(false);
  // The tab list is a column from 768px up and a two-column grid below it.
  const [vertical, setVertical] = useState(true);
  const [wideMotion, setWideMotion] = useState(false);
  // Whether the heading, list and preview together fit in the window below the navbar.
  const [fits, setFits] = useState(false);
  const pinned = wideMotion && fits;
  const layoutRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const pinStep = useRef(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shownTab = useRef(0);
  const baseId = useId();
  const count = content.tabs.length;
  const autoplay = canRotate && !pinned;
  const running = autoplay && inView && pageVisible && !paused && !held;

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)');
    const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => {
      setVertical(wide.matches);
      setCanRotate(motionAllowed.matches);
    };
    update();
    wide.addEventListener('change', update);
    motionAllowed.addEventListener('change', update);
    return () => {
      wide.removeEventListener('change', update);
      motionAllowed.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const update = () => setWideMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // The pinned frame is exactly the window below the navbar, so the content has to fit in it.
  // The tallest state seen counts (the selected option's description changes the height), and a
  // window that is mid-scroll in the pinned view never flips back, so the page cannot jump.
  useEffect(() => {
    const layout = layoutRef.current;
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!layout || !frame || !track) return;
    let tallest = 0;
    const measure = () => {
      const style = getComputedStyle(frame);
      const top = Number.parseFloat(style.top) || 0;
      const pad = Number.parseFloat(style.paddingBlockStart) || 0;
      // Height of the pinned arrangement: heading above options in one column, preview beside.
      const [heading, tabs, stage] = Array.from(layout.children) as HTMLElement[];
      const gap = Number.parseFloat(getComputedStyle(layout).rowGap) || 0;
      const column = (heading?.offsetHeight ?? 0) + gap + (tabs?.offsetHeight ?? 0);
      tallest = Math.max(tallest, column, stage?.offsetHeight ?? 0);
      const fitsNow = tallest <= window.innerHeight - top - pad * 2;
      const stuck = track.getBoundingClientRect().top < top - 1;
      setFits((previous) => (previous && stuck ? true : fitsNow));
    };
    const onResize = () => {
      tallest = 0;
      measure();
    };
    measure();
    const observer = new ResizeObserver(measure);
    Array.from(layout.children).forEach((child) => observer.observe(child));
    window.addEventListener('resize', onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // While pinned, the track is the frame plus the scroll distance that steps through the
  // solutions, and the scroll position inside it picks the solution. The page moves on soon
  // after the last one is shown.
  useEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!pinned || !track || !frame) return;
    const pinTop = () => Number.parseFloat(getComputedStyle(frame).top) || 0;

    const measure = () => {
      pinStep.current = Math.round(window.innerHeight * PIN_STEP_RATIO);
      const distance = (count - 1 + PIN_TAIL_RATIO) * pinStep.current;
      track.style.blockSize = `${frame.offsetHeight + distance}px`;
    };
    const sync = () => {
      const scrolled = pinTop() - track.getBoundingClientRect().top;
      const index = Math.min(count - 1, Math.max(0, Math.floor(scrolled / pinStep.current)));
      setSelected(index);
    };
    const onResize = () => {
      measure();
      sync();
    };

    measure();
    sync();
    const observer = new ResizeObserver(onResize);
    observer.observe(frame);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', onResize);
      track.style.blockSize = '';
    };
  }, [pinned, count]);

  useEffect(() => {
    const layout = layoutRef.current;
    if (!layout) return;
    // "In view" means crossing the middle half of the window, so rotation never starts unseen.
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { rootMargin: '-25% 0px' },
    );
    observer.observe(layout);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setSelected((selected + 1) % count), ROTATION_MS);
    return () => window.clearTimeout(timer);
  }, [running, selected, count]);

  // Phones: the options are one sideways row, so keep the selected one in view as it changes.
  // Only the row scrolls, never the page, and only on a new selection (not on load).
  useEffect(() => {
    if (vertical || shownTab.current === selected) return;
    shownTab.current = selected;
    const tab = tabRefs.current[selected];
    const row = tab?.parentElement;
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    const smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    row.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
  }, [selected, vertical]);

  // A footer link to a solution opens its preview and shows the whole section, not just its tab.
  useEffect(() => {
    function openHashTarget() {
      const hash = window.location.hash.slice(1);
      const index = content.tabs.findIndex((tab) => solutionId(tab.title) === hash);
      if (index < 0) return;
      setSelected(index);
      setPaused(true);
      requestAnimationFrame(() => {
        tabRefs.current[index]?.focus({ preventScroll: true });
        if (pinStep.current) scrollToSolution(index, 'instant');
        else layoutRef.current?.scrollIntoView({ block: 'start' });
      });
    }
    // Following the link for the current hash again fires no hashchange.
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link?.hash && link.hash === window.location.hash) openHashTarget();
    }
    openHashTarget();
    window.addEventListener('hashchange', openHashTarget);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', openHashTarget);
      document.removeEventListener('click', onClick);
    };
  }, [content.tabs]);

  /** Moves the page to the middle of a solution's scroll band so the pinned view shows it. */
  function scrollToSolution(index: number, behavior: ScrollBehavior = 'smooth') {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame || !pinStep.current) return;
    const pinTop = Number.parseFloat(getComputedStyle(frame).top) || 0;
    const top = window.scrollY + track.getBoundingClientRect().top - pinTop;
    window.scrollTo({ top: top + (index + 0.5) * pinStep.current, behavior });
  }

  function select(index: number) {
    setSelected(index);
    if (pinned) scrollToSolution(index);
  }

  function focusTab(index: number) {
    select(index);
    tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((index + 1) % count);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((index - 1 + count) % count);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(count - 1);
    }
  }

  const pause = () => setPaused(true);
  // Shared by the tabs and previews, but not the control, so Play works while it is hovered.
  const interaction = {
    onClick: pause,
    onFocus: pause,
    onPointerMove: (event: PointerEvent) => {
      // Scrolling under a still mouse also fires this event, with no movement.
      if (event.pointerType === 'mouse' && (event.movementX || event.movementY)) setHeld(true);
    },
    onPointerLeave: () => setHeld(false),
  };

  return (
    <section
      id="solutions"
      className={cx(styles.section, pinned && styles.sectionPinned)}
      aria-labelledby="solutions-title"
    >
      <div ref={trackRef} className={cx(pinned && styles.pinned)}>
        <div ref={frameRef} className={styles.pinFrame}>
          <div className={styles.container}>
            <div ref={layoutRef} className={styles.layout}>
              <SectionHeading
                id="solutions-title"
                tone="dark"
                headline={content.headline}
                description={content.subtitle}
                className={styles.heading}
              />

              <div
                role="tablist"
                aria-label="NivoCraft automations"
                aria-orientation={vertical ? 'vertical' : 'horizontal'}
                className={styles.tabs}
                {...interaction}
              >
                {content.tabs.map((tab, index) => {
                  const Icon = ICONS[tab.icon];
                  const isSelected = index === selected;
                  return (
                    <button
                      key={tab.title}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={solutionId(tab.title)}
                      aria-selected={isSelected}
                      aria-controls={`${baseId}-panel-${index}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => select(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={cx(styles.tab, isSelected && styles.tabSelected)}
                    >
                      <span className={styles.tabIcon} aria-hidden="true">
                        {Icon && <Icon width={20} height={20} />}
                      </span>
                      <span className={styles.tabText}>
                        <span className={styles.tabTitle}>{tab.title}</span>
                        <span className={styles.tabDescription}>
                          <span className={styles.tabDescriptionText}>{tab.description}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className={styles.stage} data-rotating={running}>
                {autoplay && (
                  <button
                    type="button"
                    className={styles.control}
                    aria-label={paused ? 'Play automatic rotation' : 'Pause automatic rotation'}
                    onClick={() => setPaused(!paused)}
                  >
                    {paused ? (
                      <Play aria-hidden="true" width={18} height={18} />
                    ) : (
                      <Pause aria-hidden="true" width={18} height={18} />
                    )}
                  </button>
                )}

                {/* Every panel shares one grid cell, so the tallest sets the height and nothing shifts. */}
                <div className={styles.panels} {...interaction}>
                  {content.tabs.map((tab, index) => (
                    <div
                      key={tab.title}
                      id={`${baseId}-panel-${index}`}
                      role="tabpanel"
                      aria-hidden={index !== selected}
                      aria-labelledby={solutionId(tab.title)}
                      className={cx(styles.panel, index === selected && styles.panelSelected)}
                    >
                      <p className={styles.description}>{tab.description}</p>
                      <div className={styles.solves}>
                        <span>Solves</span>
                        <ul className={styles.solvesList}>
                          {tab.solves.map((problem) => (
                            <li key={problem}>
                              <a className={styles.solvesLink} href={`#${challengeId(problem)}`}>
                                {problem}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <SolutionPreview panel={tab.panel} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
