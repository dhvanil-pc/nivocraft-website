import { Screenshot } from '@/components/patterns/Screenshot';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeWebsiteContent } from '@/types/pages/home';

import { CaseStudyTabs } from './CaseStudyTabs';
import { ChapterHeading } from './ChapterHeading';

import styles from './WebsiteChapter.module.css';

/**
 * Chapter 02. The nested #work block is the case study: the only place on the page that names or
 * shows the client.
 */
export function WebsiteChapter({ content }: { content: HomeWebsiteContent }) {
  return (
    <Section labelledBy="website-title">
      <ChapterHeading id="website-title" chapter={content} />

      <section id="work" className={styles.work} aria-labelledby="work-title">
        <h3 id="work-title" className={`mono ${styles.workLabel}`}>
          {content.caseStudyLabel}
        </h3>
        <CaseStudyTabs
          label={content.tabsLabel}
          tabs={content.tabs.map((tab) => ({
            id: tab.id,
            label: tab.label,
            panel: (
              <>
                <Screenshot
                  shot={tab.shot}
                  sizes="(min-width: 1280px) 1136px, 92vw"
                  enlargeLabel={content.enlargeLabel}
                />
                <figcaption className={styles.caption}>{tab.caption}</figcaption>
              </>
            ),
          }))}
        />
        <TextLink href={content.projectLink.href}>{content.projectLink.label}</TextLink>
      </section>

      <div className={styles.group}>
        <h3>{content.buildHeading}</h3>
        <ul className={styles.build}>
          {content.build.map((item) => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.group}>
        <h3>{content.howHeading}</h3>
        <ul className={styles.how}>
          {content.how.map((item) => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
