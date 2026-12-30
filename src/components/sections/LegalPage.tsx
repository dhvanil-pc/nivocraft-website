import Link from 'next/link';

import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { ROUTES } from '@/config/routes';
import { type LegalPageContent } from '@/types/content';

import styles from './LegalPage.module.css';

/** A legal document, or a short notice while its approved text is not ready. */
export function LegalPage({ content }: { content: LegalPageContent }) {
  return (
    <article className={styles.page}>
      <Breadcrumbs items={[{ name: content.title, path: content.path }]} />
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
        <>
          <p>We’re preparing this page. The full text will be published here.</p>
          <p>
            <Link href={ROUTES.home}>Back to the homepage</Link>
          </p>
        </>
      )}
    </article>
  );
}
