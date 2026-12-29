import Link from 'next/link';

import { ROUTES } from '@/config/routes';
import { type LegalPageContent } from '@/types/content';

import { Crumbs } from './blocks';
import styles from './LegalDocument.module.css';

/** A legal document in the redesigned frame, or a short notice while its approved text is pending. */
export function LegalDocument({ content }: { content: LegalPageContent }) {
  return (
    <article className={`wrap ${styles.page}`}>
      <Crumbs items={[{ name: content.title, path: content.path }]} />
      <h1 className={styles.title}>{content.title}</h1>
      {content.sections.length > 0 ? (
        content.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.link && (
              <p>
                <Link href={section.link.href}>{section.link.label}</Link>
              </p>
            )}
          </section>
        ))
      ) : (
        <div className={styles.section}>
          <p>We’re preparing this page. The full text will be published here.</p>
          <p>
            <Link href={ROUTES.home}>Back to the home page</Link>
          </p>
        </div>
      )}
    </article>
  );
}
