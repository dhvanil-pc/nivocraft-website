import { Check } from 'lucide-react';

import { OfferingVisual } from '@/components/visuals/Previews';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { ROUTES } from '@/config/routes';
import { type ServicesOverviewContent } from '@/types/sections';

import styles from './ServiceLanes.module.css';

/** The services one after another, each beside a picture of what it produces. Sides alternate. */
export function ServiceLanes({ content }: { content: ServicesOverviewContent }) {
  return (
    <Section id="services" intro={content}>
      <div className={styles.lanes}>
        {content.lanes.map((lane) => (
          <article key={lane.slug} className={styles.lane}>
            <Reveal variant="fade" className={styles.visual}>
              <OfferingVisual visual={lane.visual} />
            </Reveal>
            <div className={styles.copy}>
              <h3 className={styles.title}>{lane.title}</h3>
              <p className={styles.text}>{lane.description}</p>
              <ul className={styles.points}>
                {lane.points.map((point) => (
                  <li key={point}>
                    <Check aria-hidden="true" width={18} height={18} strokeWidth={2.25} />
                    {point}
                  </li>
                ))}
              </ul>
              <Button href={ROUTES.service(lane.slug)} variant="outline" size="sm" arrow>
                {lane.linkLabel}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
