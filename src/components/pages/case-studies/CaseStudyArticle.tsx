import { Plus } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode } from 'react';

import { SolutionPreview } from '@/components/sections/SolutionPreview';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { LumenPreview } from '@/components/visuals/LumenPreview';
import { ROUTES } from '@/config/routes';
import { getCaseStudyLayout, getCaseStudyServices } from '@/content/case-studies/layouts';
import { DISCOVERY_CTA } from '@/content/cta';
import { getOfferings } from '@/content/services';
import { type CaseStudy } from '@/types/content';

import styles from './CaseStudyArticle.module.css';
import { Figure } from './Figure';
import { ViewSwitch } from './ViewSwitch';

/** A part of the story: its heading above its content. */
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
      <div className={styles.container}>
        <h2 id={`${id}-title`} className={styles.heading}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** The main picture: the website and admin panel views, one screenshot or an illustration. */
function Lead({ study }: { study: CaseStudy }) {
  const { views: pictures = [], crops } = getCaseStudyLayout(study);
  const views = pictures.flatMap((view, index) => {
    // The featured picture has no caption of its own, so its description stands in for one.
    const featured = 'image' in study.featured ? study.featured.image : undefined;
    const shot =
      study.screenshots.find(({ src }) => src === view.src) ??
      (featured?.src === view.src ? { ...featured, caption: 'The home page.' } : undefined);
    return shot
      ? [
          {
            label: view.label,
            content: <Figure shot={shot} crop={crops?.[shot.src]} preload={index === 0} />,
          },
        ]
      : [];
  });

  if (views.length > 1) return <ViewSwitch label="Which side to show" views={views} />;
  if ('illustration' in study.featured) return <LumenPreview />;
  return <Figure shot={{ ...study.featured.image, caption: study.title }} preload />;
}

/** Reusable case study template, laid out as an article. Parts without content are left out. */
export function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const [name, subtitle] = study.title.split(': ');
  const { groups, crops } = getCaseStudyLayout(study);
  const gallery = study.screenshots.filter((shot) => shot.illustrates === undefined);
  const facts = [
    { term: 'Client', value: name ?? study.title },
    { term: 'Industry', value: study.industry },
    { term: 'Services', value: getCaseStudyServices(study) },
    { term: 'Tools', value: study.tools.join(', ') },
  ];

  return (
    <article>
      <header className={styles.hero}>
        <div className={styles.container}>
          <Breadcrumbs
            items={[
              { name: 'Case Studies', path: ROUTES.caseStudies },
              { name: name ?? study.title, path: ROUTES.caseStudy(study.slug) },
            ]}
          />
          <p className={styles.label}>{study.label}</p>
          <h1 className={styles.title}>{subtitle ? `${name}: ${subtitle}` : study.title}</h1>
          <p className={styles.lead}>{study.summary}</p>
          <div className={styles.actions}>
            <Button href={DISCOVERY_CTA.href} arrow>
              {DISCOVERY_CTA.label}
            </Button>
            <a href="#solution" className={styles.jump}>
              See what we built
            </a>
          </div>
          <div className={styles.picture}>
            <Lead study={study} />
          </div>
          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.disclosure}>{study.disclosure}</p>
        </div>
      </header>

      <Part id="overview" title="Overview">
        <div className={styles.prose}>
          {study.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Part>

      <Part id="challenges" title="What had to be solved">
        <ul className={styles.problems}>
          {study.challenges.map((challenge) => {
            const fix =
              challenge.solvedBy === undefined ? undefined : study.solution[challenge.solvedBy];
            return (
              <li key={challenge.title}>
                <div>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.detail}</p>
                </div>
                {fix && (
                  <p className={styles.fix}>
                    <span>Solved by</span>
                    <a href={`#solution-${challenge.solvedBy}`}>{fix.title}</a>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </Part>

      <Part id="solution" title="What we built">
        <div className={styles.groups}>
          {groups.map((group) => {
            const PartHeading = group.title ? 'h4' : 'h3';
            return (
              <div key={group.title ?? 'all'} className={styles.group}>
                {group.title && <h3 className={styles.groupTitle}>{group.title}</h3>}
                {group.parts.map((index) => {
                  const part = study.solution[index];
                  if (!part) return null;
                  const shots = study.screenshots.filter((shot) => shot.illustrates === index);
                  return (
                    <div key={part.title} id={`solution-${index}`} className={styles.part}>
                      <div className={styles.partText}>
                        <PartHeading className={styles.partTitle}>{part.title}</PartHeading>
                        <p>{part.description}</p>
                      </div>
                      {shots.map((shot) => (
                        <Figure key={shot.src} shot={shot} crop={crops?.[shot.src]} />
                      ))}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </Part>

      {study.previews.length > 0 && (
        <Part id="screens" title="Example screens">
          <p className={styles.prose}>Example screens with fictional people and dates.</p>
          <ul className={styles.previews}>
            {study.previews.map((preview) => (
              <li key={preview.caption}>
                <div className={styles.preview}>
                  <SolutionPreview panel={preview.panel} />
                </div>
                <p>{preview.caption}</p>
              </li>
            ))}
          </ul>
        </Part>
      )}

      {gallery.length > 0 && (
        <Part id="screenshots" title="More screens">
          <div className={styles.group}>
            {gallery.map((shot) => (
              <Figure key={shot.src} shot={shot} crop={crops?.[shot.src]} />
            ))}
          </div>
        </Part>
      )}

      <Part id="implementation" title="How it was done">
        <ol className={styles.steps}>
          {study.implementation.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        {/* Phones get the same steps closed, to keep the page short. CSS shows one list. */}
        <div className={styles.stepsCompact}>
          {study.implementation.map((step) => (
            <details key={step.title}>
              <summary>
                {step.title}
                <Plus aria-hidden="true" width={20} height={20} />
              </summary>
              <p>{step.description}</p>
            </details>
          ))}
        </div>
      </Part>

      {study.outcomes.length > 0 && (
        <Part id="outcomes" title="Measured results">
          {study.outcomesNote && <p className={styles.prose}>{study.outcomesNote}</p>}
          <dl className={styles.facts}>
            {study.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <dt>{outcome.label}</dt>
                <dd>{outcome.value}</dd>
              </div>
            ))}
          </dl>
        </Part>
      )}

      <Part id="related-services" title="Services used">
        <ul className={styles.related}>
          {study.relatedServices.flatMap(({ service, offeringIds }) =>
            getOfferings(service, offeringIds).map((offering) => (
              <li key={offering.id}>
                <Link href={ROUTES.service(service, offering.id)}>{offering.name}</Link>
                <p>{offering.summary}</p>
              </li>
            )),
          )}
        </ul>
      </Part>
    </article>
  );
}
