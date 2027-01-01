import Link from 'next/link';

import { Breadcrumbs } from '@/components/sections/Breadcrumbs';
import { ROUTES } from '@/config/routes';
import { type LegalPageContent } from '@/types/content';

import styles from './LegalPage.module.css';

/** A legal document, or a short notice while its approved text is not ready. */
export function LegalPage({ content }: { content: LegalPageContent }) {
  /* The date is the first paragraph of the approved text; it is shown under the title instead. */
  const updated = content.sections[0]?.paragraphs.find((text) => text.startsWith('Last updated'));

  return (
    <article className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ name: content.title, path: content.path }]} />
      <h1 className={styles.title}>{content.title}</h1>
      {updated && <p className={`mono ${styles.updated}`}>{updated}</p>}
      {content.sections.length > 0 ? (
        content.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.paragraphs
              .filter((paragraph) => paragraph !== updated)
              .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            {section.link && (
              <p>
                <Link href={section.link.href} className={styles.link}>
                  {section.link.label}
                </Link>
              </p>
            )}
          </section>
        ))
      ) : (
        <>
          <p>We’re preparing this page. The full text will be published here.</p>
          <p>
            <Link href={ROUTES.home} className={styles.link}>
              Back to the homepage
            </Link>
          </p>
        </>
      )}
    </article>
  );
}
