import { Check } from 'lucide-react';

import { OfferingVisual } from '@/components/visuals/Previews';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type ServiceSlug } from '@/config/routes';
import { getService } from '@/content/services';
import { type OfferingsContent } from '@/types/sections';

import { OfferingIndex } from './OfferingIndex';
import styles from './Offerings.module.css';

/**
 * Every offering of a service on one page. Each has an anchor that the menu links to, and a side
 * list keeps the reader's place on large screens.
 */
export function Offerings({
  service,
  content,
}: {
  service: ServiceSlug;
  content: OfferingsContent;
}) {
  const icons = new Map(getService(service).offerings.map(({ id, icon }) => [id, icon]));

  return (
    <section id="offerings" className={styles.section} aria-labelledby="offerings-title">
      <div className={styles.container}>
        <Reveal>
          <SectionHeading
            id="offerings-title"
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
          />
        </Reveal>
        <div className={styles.layout}>
          <OfferingIndex
            label={content.indexLabel}
            items={content.items.map(({ id, headline }) => ({
              id,
              name: headline,
              icon: <Icon name={icons.get(id) ?? 'Workflow'} size={18} />,
            }))}
          />
          <div>
            {content.items.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className={styles.item}
                aria-labelledby={`${item.id}-title`}
              >
                <div className={styles.copy}>
                  <h3 id={`${item.id}-title`} className={styles.title}>
                    {item.headline}
                  </h3>
                  <p className={styles.text}>{item.description}</p>
                  <p className={styles.example}>
                    <strong>For example:</strong> {item.example}
                  </p>
                  <ul className={styles.includes}>
                    {item.includes.map((line) => (
                      <li key={line}>
                        <Check aria-hidden="true" width={18} height={18} strokeWidth={2.25} />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <Reveal variant="fade" className={styles.visual}>
                  <div className={styles.preview}>
                    <OfferingVisual visual={item.visual} />
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
