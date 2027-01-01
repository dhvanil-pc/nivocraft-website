import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type WebsitePage } from '@/types/pages/services';

import { SiteAdminSwitch } from './SiteAdminSwitch';

import styles from './Website.module.css';

/** The client project, labelled as the case study: what customers see and what the owner edits. */
export function CaseStudyViews({
  project,
  views,
}: {
  project: WebsitePage['project'];
  views: WebsitePage['views'];
}) {
  return (
    <Section
      id="case-study"
      tone="sand"
      intro={{
        eyebrow: project.label,
        headline: [{ text: project.headline }],
        description: project.description,
      }}
    >
      <SiteAdminSwitch label={views.label} views={views.items} />
      <div className={styles.more}>
        <TextLink href={project.link.href}>{project.link.label}</TextLink>
      </div>
    </Section>
  );
}
