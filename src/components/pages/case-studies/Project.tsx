import { Ledger } from '@/components/patterns/Ledger';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { getCaseStudyLayout, getCaseStudyServices } from '@/content/case-studies/layouts';
import { type CaseStudy } from '@/types/content';

import { Figure } from './Figure';
import styles from './Project.module.css';

/** One published project: name, real screens, facts, what was built and a link. */
export function Project({ study, first }: { study: CaseStudy; first: boolean }) {
  const layout = getCaseStudyLayout(study);
  const [client, subtitle] = study.title.split(': ');
  const highlights = layout.highlights.flatMap((index) => study.solution[index] ?? []);
  const facts = [
    { term: 'Client', value: client ?? study.title },
    { term: 'Industry', value: study.industry },
    { term: 'Services', value: getCaseStudyServices(study) },
    { term: 'Built', value: layout.built },
  ];
  const image = 'image' in study.featured ? study.featured.image : undefined;

  return (
    <Section tight labelledBy={`project-${study.slug}`}>
      <article aria-labelledby={`project-${study.slug}`}>
        <p className={`mono ${styles.label}`}>{study.label}</p>
        <h2 id={`project-${study.slug}`}>{subtitle ? `${client}: ${subtitle}` : study.title}</h2>
        <p className={`lead ${styles.summary}`}>{study.summary}</p>

        {image && (
          <div className={styles.picture}>
            <Figure
              shot={{ ...image, caption: 'The home page.' }}
              mobile={layout.phoneViews?.[image.src]}
              domain={layout.domain}
              crop={layout.crops?.[image.src]}
              priority={first}
            />
          </div>
        )}

        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="mono">{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <Ledger
          titleAs="h3"
          rows={highlights.map((part) => ({
            title: part.title,
            detail: <p>{part.description}</p>,
          }))}
        />

        <p className={styles.more}>
          <Button href={ROUTES.caseStudy(study.slug)} variant="secondary" arrow>
            Read the case study
          </Button>
        </p>
      </article>
    </Section>
  );
}
