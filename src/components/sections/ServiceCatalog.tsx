import Link from 'next/link';

import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { type ServicesPageContent } from '@/types/sections';

import styles from './ServiceCatalog.module.css';

/** Both services with every offering, as a directory. */
export function ServiceCatalog({ content }: { content: ServicesPageContent['catalog'] }) {
  return (
    <Section id="service-list" intro={content} tone="mint">
      <div className={styles.lanes}>
        {content.lanes.map((lane) => {
          const service = getService(lane.slug);
          return (
            <div key={lane.slug} className={styles.lane}>
              <h3 className={styles.title}>{service.name}</h3>
              <p className={styles.text}>{service.summary}</p>
              <p className={styles.benefit}>{lane.benefit}</p>
              <ul className={styles.list}>
                {service.offerings.map((offering) => (
                  <li key={offering.id}>
                    <Link href={ROUTES.service(lane.slug, offering.id)} className={styles.link}>
                      <Icon name={offering.icon} size={22} className={styles.icon} />
                      <span>
                        <b>{offering.name}</b>
                        <span className={styles.summary}>{offering.summary}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <TextLink href={ROUTES.service(lane.slug)}>{lane.linkLabel}</TextLink>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
