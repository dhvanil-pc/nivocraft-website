import Image from 'next/image';

import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { getCaseStudyLayout } from '@/content/case-studies/layouts';
import { getOfferings, getService } from '@/content/services';
import { type CaseStudy } from '@/types/content';

import styles from './ProjectList.module.css';

/** One project as an editorial feature: screenshot, facts, what was built and a link. */
function Project({ study, first }: { study: CaseStudy; first: boolean }) {
  const layout = getCaseStudyLayout(study);
  const [client, subtitle] = study.title.split(': ');
  const highlights = layout.highlights.flatMap((index) => study.solution[index] ?? []);
  const services = study.relatedServices.flatMap(({ service, offeringIds }) =>
    getOfferings(service, offeringIds).map((offering) => offering.name),
  );
  const facts = [
    { term: 'Client', value: client ?? study.title },
    { term: 'Industry', value: study.industry },
    {
      term: 'Services',
      value: services.length > 0 ? services.join(', ') : getService(study.category).name,
    },
    { term: 'Built', value: layout.built },
  ];
  const image = 'image' in study.featured ? study.featured.image : undefined;

  return (
    <article className={styles.project} aria-labelledby={`project-${study.slug}`}>
      <div className={styles.intro}>
        <p className={styles.label}>{study.label}</p>
        <h2 id={`project-${study.slug}`} className={styles.title}>
          {subtitle ? `${client}: ${subtitle}` : study.title}
        </h2>
        <p className={styles.summary}>{study.summary}</p>
      </div>

      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          preload={first}
          sizes="(min-width: 1200px) 1120px, 100vw"
          className={styles.image}
        />
      )}

      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt>{fact.term}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className={styles.built}>
        {highlights.map((part) => (
          <li key={part.title}>
            <h3>{part.title}</h3>
            <p>{part.description}</p>
          </li>
        ))}
      </ul>

      <TextLink href={ROUTES.caseStudy(study.slug)}>Read the case study</TextLink>
    </article>
  );
}

/** Published projects one after another, each under its own rule. */
export function ProjectList({ studies }: { studies: readonly CaseStudy[] }) {
  return (
    <div className={styles.list}>
      {studies.map((study, index) => (
        <Project key={study.slug} study={study} first={index === 0} />
      ))}
    </div>
  );
}
