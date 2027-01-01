import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { type HomeServicesContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ServiceLedger.module.css';

/** The three services as ruled rows of one ledger. */
export function ServiceLedger({ content }: { content: HomeServicesContent }) {
  return (
    <section id="services" className={base.section} aria-labelledby="services-title">
      <div className={base.container}>
        <h2 id="services-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <ul className={styles.rows}>
          {content.items.map((item) => (
            <li key={item.slug} className={styles.row}>
              <div>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.start}>
                  <strong>{content.startLabel}</strong> {item.startIf}
                </p>
                <TextLink href={ROUTES.service(item.slug)}>{item.linkLabel}</TextLink>
              </div>
              <div>
                <p className={styles.receiveLabel}>{content.receiveLabel}</p>
                <ul className={styles.receive}>
                  {item.receive.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
