import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { type HomeServicesContent, type ServiceArtifact } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './ServiceLedger.module.css';

function Artifact({ artifact, label }: { artifact: ServiceArtifact; label: string }) {
  return (
    <figure className={styles.artifact}>
      <figcaption className={styles.artifactLabel}>{label}</figcaption>
      {artifact.type === 'message' && (
        <p className={styles.message}>
          <span className={styles.time}>{artifact.time}</span>
          {artifact.text}
        </p>
      )}
      {artifact.type === 'address' && (
        <>
          <p className={styles.address}>{artifact.url}</p>
          <p className={styles.action}>{artifact.action}</p>
        </>
      )}
      {artifact.type === 'document' && (
        <div className={styles.document}>
          <p className={styles.documentTitle}>{artifact.title}</p>
          {artifact.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
    </figure>
  );
}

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
              <h3 className={styles.name}>{item.name}</h3>
              <div className={styles.body}>
                <p className={styles.start}>
                  <strong>{content.startLabel}</strong> {item.startIf}
                </p>
                <p className={styles.receiveLabel}>{content.receiveLabel}</p>
                <ul className={styles.receive}>
                  {item.receive.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <TextLink href={ROUTES.service(item.slug)}>{item.linkLabel}</TextLink>
              </div>
              <Artifact artifact={item.artifact} label={content.artifactLabel} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
