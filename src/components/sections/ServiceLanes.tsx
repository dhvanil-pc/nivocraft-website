import { OfferingVisual } from '@/components/visuals/Previews';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { type ServicesOverviewContent } from '@/types/sections';

import Link from 'next/link';

import styles from './ServiceLanes.module.css';

/** The two services with equal weight: a picture, a promise and every offering. */
export function ServiceLanes({ content }: { content: ServicesOverviewContent }) {
  return (
    <Section id="services" intro={content} tone="mint">
      <div className={styles.lanes}>
        {content.lanes.map((lane, index) => (
          <Reveal key={lane.slug} delay={index * 90} className={styles.lane}>
            <div className={styles.visual}>
              <OfferingVisual visual={lane.visual} />
            </div>
            <h3 className={styles.title}>{lane.title}</h3>
            <p className={styles.text}>{lane.description}</p>
            <ul className={styles.offerings}>
              {getService(lane.slug).offerings.map((offering) => (
                <li key={offering.id}>
                  <Link href={ROUTES.service(lane.slug, offering.id)}>{offering.name}</Link>
                </li>
              ))}
            </ul>
            <div className={styles.action}>
              <Button href={ROUTES.service(lane.slug)} variant="outline" size="sm" arrow>
                {lane.linkLabel}
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
