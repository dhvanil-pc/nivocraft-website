import { Plus } from 'lucide-react';

import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BOOKING_URL } from '@/config/business';
import { faqJsonLd } from '@/lib/seo/json-ld';
import { type FaqContent } from '@/types/sections';

import styles from './Faq.module.css';

export interface FaqProps {
  content: FaqContent;
  /** Show the prompt and button under the questions. Only Med Spas keeps it, as approved copy. */
  showCta?: boolean;
  /** Questions shown outright. The rest sit under "More questions". */
  limit?: number;
}

/**
 * Buyer questions, with matching structured data. Native details/summary: keyboard and screen
 * reader support without JavaScript. The closing call to action follows, so the booking prompt
 * under the questions is off unless a page asks for it.
 */
export function Faq({ content, showCta = false, limit = content.items.length }: FaqProps) {
  const question = (item: FaqContent['items'][number], open = false) => (
    <details key={item.question} className={styles.item} open={open}>
      <summary className={styles.summary}>
        {item.question}
        <Plus className={styles.toggle} aria-hidden="true" width={24} height={24} />
      </summary>
      <p className={styles.answer}>{item.answer}</p>
    </details>
  );
  const rest = content.items.slice(limit);

  return (
    <section
      id="faq"
      className={rest.length > 0 ? `${styles.section} ${styles.compact}` : styles.section}
      aria-labelledby="faq-title"
    >
      <JsonLd data={faqJsonLd(content.items)} />
      <div className={styles.container}>
        <Reveal>
          <SectionHeading
            id="faq-title"
            eyebrow={content.eyebrow}
            headline={content.headline}
            className={styles.heading}
          />
        </Reveal>

        <Reveal delay={100} className={styles.list}>
          {content.items.slice(0, limit).map((item, index) => question(item, index === 0))}
          {rest.length > 0 && (
            <details className={styles.more} data-more>
              <summary className={styles.moreSummary}>More questions</summary>
              {rest.map((item) => question(item))}
            </details>
          )}
        </Reveal>

        {showCta && (
          <div className={styles.cta}>
            <p className={styles.ctaPrompt}>{content.ctaPrompt}</p>
            <Button href={BOOKING_URL} variant="outline" size="sm" arrow>
              {content.ctaLabel}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
