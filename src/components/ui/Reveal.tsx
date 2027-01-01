'use client';

import {
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './Reveal.module.css';

export interface RevealProps extends Omit<HTMLAttributes<HTMLElement>, 'style'> {
  children: ReactNode;
  /** Fade only, or fade with a short upward move. */
  variant?: 'fade' | 'rise';
  /** Stagger offset in milliseconds. Use `staggerDelay(index)` from '@/lib/utils/stagger' for items in a group. */
  delay?: number;
  as?: 'div' | 'li';
  className?: string;
  ref?: Ref<HTMLElement>;
}

/**
 * One-time entrance when the element scrolls into view. Content is fully visible without
 * scripts, for elements already on screen at load, and with reduced motion. Elements on
 * screen at load animate through the `enter-*` classes in animations.css instead.
 */
export function Reveal({
  children,
  variant = 'rise',
  delay = 0,
  as: Tag = 'div',
  className,
  ref: forwardedRef,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<'pending' | 'shown'>();

  const setRef = useCallback(
    (node: HTMLElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) (forwardedRef as { current: HTMLElement | null }).current = node;
    },
    [forwardedRef],
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 1.1) return;

    setState('pending');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setState('shown');
        observer.disconnect();
      },
      // Starts just below the fold, so fast scrolling never lands on blank content.
      { threshold: 0.05, rootMargin: '0px 0px 10% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // One element type for both tags, so the pass-through handlers type-check for div and li alike.
  const Element = Tag as 'div';
  return (
    <Element
      {...(rest as HTMLAttributes<HTMLDivElement>)}
      ref={setRef as Ref<HTMLDivElement>}
      data-state={state}
      className={cx(styles.reveal, variant === 'rise' && styles.rise, className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Element>
  );
}
