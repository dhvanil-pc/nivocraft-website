import { ROUTES } from '@/config/routes';
import { getPublishedCaseStudies } from '@/content/case-studies';

import { LinkIndex } from './blocks';

/** Published case studies as an index. Each entry carries its honest label. */
export function CaseStudyIndex({ slugs }: { slugs?: string[] }) {
  const studies = getPublishedCaseStudies().filter((study) => !slugs || slugs.includes(study.slug));
  return (
    <LinkIndex
      items={studies.map((study) => ({
        title: study.title,
        href: ROUTES.caseStudy(study.slug),
        text: study.summary,
        meta: `${study.label} · ${study.industry}`,
      }))}
    />
  );
}
