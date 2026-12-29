'use client';

import Link from 'next/link';
import { useEffect } from 'react';

import { BUSINESS } from '@/config/business';

/**
 * Shown when a page fails to render. Deliberately plain (global layout classes only), so it still
 * works when the page's own components are the problem.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" tabIndex={-1} className="container section">
      <h1>Something went wrong</h1>
      <p>
        This page didn’t load as it should. Please try again. If it keeps happening, email us at{' '}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
      <p>
        <button type="button" onClick={() => retry()}>
          Try again
        </button>{' '}
        <Link href="/">Go to the home page</Link>
      </p>
    </main>
  );
}
