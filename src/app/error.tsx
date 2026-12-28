'use client';

import { useEffect } from 'react';

import { MessagePage } from '@/components/pages/MessagePage';
import { BUSINESS } from '@/config/business';

/** Shown when a page fails to render. The header stays available above it. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" tabIndex={-1}>
      <MessagePage title="Something went wrong">
        <p>
          This page didn’t load as it should. Please try again. If it keeps happening, email us at{' '}
          <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
        </p>
        <button type="button" onClick={() => retry()}>
          Try again
        </button>
      </MessagePage>
    </main>
  );
}
