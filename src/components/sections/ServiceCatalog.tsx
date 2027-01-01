import Link from 'next/link';

import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { type CompareContent, type ServiceCatalogContent } from '@/types/sections';

import styles from './ServiceCatalog.module.css';

/** Every service with every offering, as a directory. */
export function ServiceCatalog({
  content,
  startHere,
}: {
  content: ServiceCatalogContent;
  /** Comparison row that says when each service is the place to start; cells follow lane order. */
  startHere?: CompareContent['rows'][number];
}) {
  return (
    <Section id="service-list" intro={content}>
      <div className={styles.lanes}>
        {content.lanes.map((lane, index) => (
          <Reveal key={lane.slug} delay={index * 90} className={styles.lane}>
            <h3 className={styles.title}>{lane.title}</h3>
            {startHere && (
              <p className={styles.start}>
                <strong>{startHere.label}</strong> {startHere.cells[index]}
              </p>
            )}
            <p className={styles.benefit}>{lane.benefit}</p>
            <p className={styles.text}>{lane.description}</p>
            <ul className={styles.list}>
              {getService(lane.slug).offerings.map((offering) => (
                <li key={offering.id}>
                  <Link href={ROUTES.service(lane.slug, offering.id)} className={styles.link}>
                    <Icon name={offering.icon} size={20} className={styles.icon} />
                    {offering.name}
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href={ROUTES.service(lane.slug)} className={styles.more}>
              {`${lane.title} in detail`}
            </TextLink>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
