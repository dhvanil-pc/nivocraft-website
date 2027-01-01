import { Plus } from 'lucide-react';
import { type ReactNode } from 'react';

import { Ledger } from '@/components/patterns/Ledger';
import { PageIntro } from '@/components/sections/PageIntro';
import { SolutionPreview } from '@/components/sections/SolutionPreview';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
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
function Part({
  id,
  title,
  tone,
  children,
}: {
  id: string;
  title: string;
  tone?: SectionTone;
  children: ReactNode;
}) {
  return (
    <Section id={id} tone={tone} tight labelledBy={`${id}-title`}>
      <SectionHeading id={`${id}-title`} headline={title} className={styles.heading} />
      {children}
    </Section>
  );
}

/** The main pictures: the website and admin panel views, one screenshot or an illustration. */
function Lead({ study }: { study: CaseStudy }) {
  const { views: pictures = [], crops, phoneViews, domain } = getCaseStudyLayout(study);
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
            content: (
              <Figure
                shot={shot}
                crop={crops?.[shot.src]}
                mobile={phoneViews?.[shot.src]}
                domain={domain}
                priority={index === 0}
              />
            ),
          },
        ]
      : [];
  });

  if (views.length > 1) return <ViewSwitch label="Which side to show" views={views} />;
  if ('illustration' in study.featured) return <LumenPreview />;
  return <Figure shot={{ ...study.featured.image, caption: study.title }} priority />;
}

/** Reusable case study template, laid out as an article. Parts without content are left out. */
export function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const [name, subject] = study.title.split(': ');
  const { groups, crops } = getCaseStudyLayout(study);
  const gallery = study.screenshots.filter((shot) => shot.illustrates === undefined);
  const facts = [
    { term: 'Client', value: name ?? study.title },
    { term: 'Industry', value: study.industry },
    { term: 'Services', value: getCaseStudyServices(study) },
  ];
  /* Screens are numbered in the order the story shows them. */
  const screens = groups
    .flatMap((group) => group.parts)
    .flatMap((index) => study.screenshots.filter((shot) => shot.illustrates === index))
    .map(({ src }) => src);

  return (
    <article>
      <PageIntro
        content={{ headline: study.title, description: study.summary }}
        title={
          subject && (
            <>
              <span className={styles.client}>{name}:</span> {subject}
            </>
          )
        }
        eyebrow={study.label}
        className={styles.intro}
        breadcrumbs={[
          { name: 'Case Studies', path: ROUTES.caseStudies },
          { name: name ?? study.title, path: ROUTES.caseStudy(study.slug) },
        ]}
        artifact={
          <div className={styles.factSheet}>
            <dl>
              {facts.map((fact) => (
                <div key={fact.term}>
                  <dt className="mono">{fact.term}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p>{study.disclosure}</p>
          </div>
        }
      >
        <Button href={DISCOVERY_CTA.href} arrow>
          {DISCOVERY_CTA.label}
        </Button>
        <TextLink href="#solution">See what we built</TextLink>
      </PageIntro>

      <section className={styles.lead} aria-label="Screens from the finished work">
        <div className="container">
          <Lead study={study} />
        </div>
      </section>

      <Part id="overview" title="Overview">
        <div className={styles.prose}>
          {study.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Part>

      <Part id="challenges" title="What had to be solved" tone="sand">
        {/* Roles are explicit because phones restack the rows, which can drop table semantics. */}
        <table className={styles.problems} role="table" aria-labelledby="challenges-title">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col" className="mono">
                Problem
              </th>
              <th role="columnheader" scope="col" className="mono">
                Why it mattered
              </th>
              <th role="columnheader" scope="col" className="mono">
                Solved by
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {study.challenges.map((challenge) => {
              const fix =
                challenge.solvedBy === undefined ? undefined : study.solution[challenge.solvedBy];
              return (
                <tr role="row" key={challenge.title}>
                  <th role="rowheader" scope="row">
                    {challenge.title}
                  </th>
                  <td role="cell">{challenge.detail}</td>
                  <td role="cell">
                    {fix && (
                      <>
                        <span className={`mono ${styles.cellLabel}`} aria-hidden="true">
                          Solved by
                        </span>
                        <a href={`#solution-${challenge.solvedBy}`}>{fix.title}</a>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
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
                      {shots.map((shot) => {
                        const screen = screens.indexOf(shot.src) + 1;
                        return (
                          <div key={shot.src} className={styles.screen}>
                            <p className={`mono ${styles.screenNumber}`}>
                              Screen {String(screen).padStart(2, '0')}
                            </p>
                            <Figure
                              shot={shot}
                              crop={crops?.[shot.src]}
                              sizes="(min-width: 1024px) 896px, 92vw"
                            />
                          </div>
                        );
                      })}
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

      <Part id="implementation" title="How it was done" tone="night">
        <div className={styles.steps}>
          <Ledger
            titleAs="h3"
            rows={study.implementation.map((step) => ({
              title: step.title,
              detail: <p>{step.description}</p>,
            }))}
          />
        </div>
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
        <div className={styles.stack}>
          <p className={`mono ${styles.stackLabel}`} id="stack-label">
            Built with
          </p>
          <ul aria-labelledby="stack-label">
            {study.tools.map((tool) => (
              <li key={tool}>
                <Chip>{tool}</Chip>
              </li>
            ))}
          </ul>
        </div>
      </Part>

      {study.outcomes.length > 0 && (
        <Part id="outcomes" title="Measured results">
          {study.outcomesNote && <p className={styles.prose}>{study.outcomesNote}</p>}
          <Ledger
            rows={study.outcomes.map((outcome) => ({
              meta: outcome.label,
              title: outcome.value,
            }))}
          />
        </Part>
      )}

      <Part id="related-services" title="Services used">
        <ul className={styles.related}>
          {study.relatedServices.flatMap(({ service, offeringIds }) =>
            getOfferings(service, offeringIds).map((offering) => (
              <li key={offering.id}>
                <TextLink href={ROUTES.service(service, offering.id)}>{offering.name}</TextLink>
              </li>
            )),
          )}
        </ul>
      </Part>
    </article>
  );
}
