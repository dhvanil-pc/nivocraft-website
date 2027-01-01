'use client';

import { useEffect } from 'react';

const SELECTOR = 'details[data-compact]';

/** Folds MobileDetails on phones and opens the one a hash link points at. */
export function MobileDetailsController() {
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)');

    const openTarget = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      const closed = target?.querySelectorAll<HTMLDetailsElement>(SELECTOR);
      /* A group anchor holds several offerings and stays folded. */
      const [only, ...rest] = closed ?? [];
      if (only && rest.length === 0) only.open = true;
      return target;
    };

    const apply = () => {
      document.querySelectorAll<HTMLDetailsElement>(SELECTOR).forEach((details) => {
        details.open = !phone.matches || details.hasAttribute('data-first');
      });
      /* Folding moves everything below, so put a hash target back in view. */
      if (phone.matches) openTarget()?.scrollIntoView({ behavior: 'instant' });
    };

    /* Router links change the hash without a hashchange event. */
    const onClick = () => window.setTimeout(openTarget);

    apply();
    phone.addEventListener('change', apply);
    window.addEventListener('hashchange', openTarget);
    document.addEventListener('click', onClick);
    return () => {
      phone.removeEventListener('change', apply);
      window.removeEventListener('hashchange', openTarget);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
