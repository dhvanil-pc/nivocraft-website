'use client';

import Image from 'next/image';
import { Expand, X } from 'lucide-react';
import { useRef } from 'react';

import { type ImageAsset } from '@/types/content';

import styles from './Screenshot.module.css';

/** A modal with the whole screenshot. Esc closes it and focus returns to the button. */
export function EnlargeDialog({ label, src, alt, width, height }: ImageAsset & { label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={styles.enlarge}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Expand aria-hidden="true" width={16} height={16} />
        {label}
      </button>
      {/* The click handler only closes on the backdrop; Esc and the button cover the keyboard. */}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={alt}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        onClose={() => trigger.current?.focus()}
      >
        <div className={styles.dialogBody}>
          <form method="dialog" className={styles.closeRow}>
            <button className={styles.enlarge}>
              <X aria-hidden="true" width={16} height={16} />
              Close
            </button>
          </form>
          <Image src={src} alt={alt} width={width} height={height} sizes="95vw" />
        </div>
      </dialog>
    </>
  );
}
