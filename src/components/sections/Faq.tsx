import { Plus } from 'lucide-react';

import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PRIMARY_CTA } from '@/content/cta';
import { faqJsonLd } from '@/lib/seo/json-ld';
import { type FaqContent } from '@/types/sections';

import styles from './Faq.module.css';

export interface FaqProps {
  content: FaqContent;
}

/** Buyer questions, with matching structured data. Native details/summary: keyboard and screen reader support without JavaScript. */
export function Faq({ content }: FaqProps) {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(content.items)} />
      <div className={styles.container}>
        <div className={styles.grid}>
          <Reveal className={styles.aside}>
            <SectionHeading
              id="faq-title"
              eyebrow={content.eyebrow}
              headline={content.headline}
              className={styles.heading}
            />
            <div className={styles.cta}>
              <p className={styles.ctaPrompt}>{content.ctaPrompt}</p>
              <Button href={PRIMARY_CTA.href} size="sm" arrow>
                {content.ctaLabel}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100} className={styles.list}>
            {content.items.map((item, index) => (
              <details key={item.question} className={styles.item} open={index === 0}>
                <summary className={styles.summary}>
                  {item.question}
                  <span className={styles.toggle} aria-hidden="true">
                    <Plus width={18} height={18} />
                  </span>
                </summary>
                <p className={styles.answer}>{item.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
