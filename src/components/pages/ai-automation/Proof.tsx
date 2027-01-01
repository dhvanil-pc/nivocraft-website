import Image from 'next/image';
import { type CSSProperties } from 'react';

import { TextLink } from '@/components/ui/TextLink';
import { type ProofContent } from '@/types/pages/services';

import styles from './Bands.module.css';

/** One real screen from client work. It is an inbox, not an automation, and says so. */
export function Proof({ content }: { content: ProofContent }) {
  return (
    <section className={styles.section} aria-labelledby="proof-title">
      <div className={styles.container}>
        <p className={styles.label}>{content.label}</p>
        <h2 id="proof-title" className={styles.title}>
          {content.headline}
        </h2>
        <p className={styles.lead}>{content.description}</p>
        <figure className={styles.figure}>
          <div
            className={styles.screen}
            style={
              {
                '--x': content.phoneCrop.x,
                '--y': content.phoneCrop.y,
                '--w': content.phoneCrop.width,
                '--h': content.phoneCrop.height,
              } as CSSProperties
            }
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={content.image.width}
              height={content.image.height}
              sizes="(max-width: 639px) 320vw, (max-width: 1200px) 92vw, 1120px"
            />
          </div>
          <figcaption>{content.caption}</figcaption>
        </figure>
        <TextLink href={content.link.href}>{content.link.label}</TextLink>
      </div>
    </section>
  );
}
