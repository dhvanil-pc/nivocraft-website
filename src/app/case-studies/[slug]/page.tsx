import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { type Metadata } from 'next';
import { type ReactNode } from 'react';
import { notFound } from 'next/navigation';

import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudyVisual } from '@/components/sections/CaseStudyCards';
import { FinalCta } from '@/components/sections/FinalCta';
import { SolutionPreview } from '@/components/sections/SolutionPreview';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
import { Headline } from '@/components/ui/Headline';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/config/routes';
import { getCaseStudy, getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE } from '@/content/case-studies/overview';
import { DISCOVERY_CTA, DISCOVERY_NOTE } from '@/content/cta';
import { getOfferings, getService } from '@/content/services';
import { caseStudyJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';
import { type CaseStudy } from '@/types/content';
import { type HeadlineSegment } from '@/types/sections';

import styles from './page.module.css';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

/** Only published studies exist as pages; every other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return createMetadata({ ...study.seo, path: ROUTES.caseStudy(study.slug) });
}

type Screenshot = CaseStudy['screenshots'][number];

/** A chapter of the story: a numbered rule, an h2 and its body in one reading column. */
function Chapter({
  id,
  number,
  eyebrow,
  headline,
  tone,
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  headline: HeadlineSegment[];
  tone?: 'paper' | 'navy';
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${styles.chapter} ${tone === 'navy' ? styles.navy : ''}`}
    >
      <div className={styles.column}>
        <p className={styles.chapterLabel}>
          <span aria-hidden="true">{number}</span> {eyebrow}
        </p>
        <h2 id={`${id}-title`} className={styles.chapterTitle}>
          <Headline segments={headline} accentClassName={styles.accent} />
        </h2>
      </div>
      {children}
    </section>
  );
}

/** A screenshot set wider than the text, so interface details stay readable. */
function Figure({ shot, priority }: { shot: Screenshot; priority?: boolean }) {
  return (
    <figure className={styles.figure}>
      {/* On phones the frame scrolls sideways, so interface text stays readable without cropping. */}
      <div
        className={styles.frame}
        tabIndex={0}
        role="group"
        aria-label={`Screenshot: ${shot.caption}`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          priority={priority}
          sizes="(min-width: 1200px) 1100px, 760px"
          className={styles.shot}
        />
      </div>
      <figcaption className={styles.caption}>{shot.caption}</figcaption>
    </figure>
  );
}

/** Reusable case study template, laid out as an article. Sections without content are left out. */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const path = ROUTES.caseStudy(study.slug);
  const [name, subtitle] = study.title.split(': ');
  const gallery = study.screenshots.filter((shot) => shot.illustrates === undefined);
  const facts = [
    { term: 'Client', value: name ?? study.title },
    { term: 'Industry', value: study.industry },
    { term: 'Service', value: getService(study.category).name },
    { term: 'Tools', value: study.tools.join(', ') },
  ];
  let chapter = 0;
  const next = () => String(++chapter).padStart(2, '0');

  return (
    <PageFrame>
      <JsonLd
        data={caseStudyJsonLd({
          name: study.title,
          description: study.summary,
          path,
          about: study.industry,
          image: 'image' in study.featured ? study.featured.image.src : undefined,
        })}
      />

      <article>
        <header className={styles.hero}>
          <div className={styles.column}>
            <Breadcrumbs
              items={[
                { name: 'Case Studies', path: ROUTES.caseStudies },
                { name: name ?? study.title, path },
              ]}
            />
            <p className={styles.kicker}>{study.label}</p>
            <h1 className={styles.title}>
              {name}
              {subtitle && (
                <>
                  : <span className={styles.accent}>{subtitle}</span>
                </>
              )}
            </h1>
            <p className={styles.lead}>{study.summary}</p>
            <div className={styles.heroActions}>
              <Button href={DISCOVERY_CTA.href} arrow>
                {DISCOVERY_CTA.label}
              </Button>
              <Button href="#solution" variant="outline">
                See what we built
              </Button>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <CaseStudyVisual study={study} priority />
          </div>
          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className={`${styles.column} ${styles.disclosure}`}>
            <strong>{study.label}.</strong> {study.disclosure}
          </p>
        </header>

        <Chapter
          id="overview"
          number={next()}
          eyebrow="Overview"
          headline={[{ text: 'Why this ' }, { text: 'project exists', accent: true }]}
        >
          <div className={`${styles.column} ${styles.prose}`}>
            {study.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Chapter>

        <Chapter
          id="challenges"
          number={next()}
          eyebrow="The problem"
          headline={[{ text: 'What had ' }, { text: 'to be solved', accent: true }]}
          tone="paper"
        >
          <div className={styles.wide}>
            <ol className={styles.problems}>
              {study.challenges.map((challenge) => {
                const fix =
                  challenge.solvedBy === undefined ? undefined : study.solution[challenge.solvedBy];
                return (
                  <li key={challenge.title} className={styles.problemCard}>
                    <h3 className={styles.problemTitle}>{challenge.title}</h3>
                    <p className={styles.problemText}>{challenge.detail}</p>
                    {fix && (
                      <a href={`#solution-${challenge.solvedBy}`} className={styles.problemFix}>
                        <span className={styles.problemFixLabel}>Solved by</span>
                        <span className={styles.problemFixTitle}>
                          {fix.title}
                          <ArrowRight
                            aria-hidden="true"
                            width={16}
                            height={16}
                            strokeWidth={2.25}
                          />
                        </span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </Chapter>

        <Chapter
          id="solution"
          number={next()}
          eyebrow="What we built"
          headline={[{ text: 'The parts ' }, { text: 'of the system', accent: true }]}
        >
          <div className={styles.parts}>
            {study.solution.map((part, index) => {
              const shots = study.screenshots.filter((shot) => shot.illustrates === index);
              return (
                <div key={part.title} id={`solution-${index}`} className={styles.part}>
                  <div className={styles.column}>
                    <h3 className={styles.partTitle}>
                      <span className={styles.partNumber} aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {part.title}
                    </h3>
                    <p className={styles.partText}>{part.description}</p>
                  </div>
                  {shots.length > 0 && (
                    <div className={shots.length > 1 ? styles.figureSet : undefined}>
                      {shots.map((shot) => (
                        <Figure key={shot.src} shot={shot} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Chapter>

        <aside className={styles.band} aria-labelledby="case-cta-title">
          <div className={styles.bandInner}>
            <div>
              <h2 id="case-cta-title" className={styles.bandTitle}>
                {study.category === 'website-development'
                  ? 'Want a website and admin panel like this?'
                  : 'Want an automation like this for your business?'}
              </h2>
              <p className={styles.bandText}>{DISCOVERY_NOTE}</p>
            </div>
            <Button href={DISCOVERY_CTA.href} tone="dark" arrow>
              {DISCOVERY_CTA.label}
            </Button>
          </div>
        </aside>

        {study.previews.length > 0 && (
          <Chapter
            id="screens"
            number={next()}
            eyebrow="Example screens"
            headline={[{ text: 'How it looks ' }, { text: 'in use', accent: true }]}
          >
            <p className={`${styles.column} ${styles.note}`}>
              Example screens with fictional people and dates.
            </p>
            <ul className={styles.previews}>
              {study.previews.map((preview) => (
                <li key={preview.caption}>
                  <div className={styles.preview}>
                    <SolutionPreview panel={preview.panel} />
                  </div>
                  <p className={styles.caption}>{preview.caption}</p>
                </li>
              ))}
            </ul>
          </Chapter>
        )}

        {gallery.length > 0 && (
          <Chapter
            id="screenshots"
            number={next()}
            eyebrow="Screenshots"
            headline={[{ text: 'Inside ' }, { text: 'the site', accent: true }]}
          >
            <div className={styles.parts}>
              {gallery.map((shot) => (
                <Figure key={shot.src} shot={shot} />
              ))}
            </div>
          </Chapter>
        )}

        <Chapter
          id="implementation"
          number={next()}
          eyebrow="How it was done"
          headline={[{ text: 'The steps ' }, { text: 'we took', accent: true }]}
          tone="navy"
        >
          <ol className={`${styles.column} ${styles.steps}`}>
            {study.implementation.map((step) => (
              <li key={step.title}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Chapter>

        {study.outcomes.length > 0 && (
          <Chapter
            id="outcomes"
            number={next()}
            eyebrow="What we measured"
            headline={[{ text: 'Measured ' }, { text: 'results', accent: true }]}
          >
            {study.outcomesNote && (
              <p className={`${styles.column} ${styles.note}`}>{study.outcomesNote}</p>
            )}
            <dl className={`${styles.column} ${styles.outcomes}`}>
              {study.outcomes.map((outcome) => (
                <div key={outcome.label}>
                  <dt>{outcome.label}</dt>
                  <dd>{outcome.value}</dd>
                </div>
              ))}
            </dl>
          </Chapter>
        )}

        <Chapter
          id="related-services"
          number={next()}
          eyebrow="Services used"
          headline={[{ text: 'Services behind ' }, { text: 'this project', accent: true }]}
          tone="paper"
        >
          <ul className={`${styles.column} ${styles.related}`}>
            {study.relatedServices.flatMap(({ service, offeringIds }) =>
              getOfferings(service, offeringIds).map((offering) => (
                <li key={offering.id}>
                  <Link href={ROUTES.service(service, offering.id)}>
                    <Icon name={offering.icon} size={22} />
                    <span>
                      <b>{offering.name}</b>
                      <span>{offering.summary}</span>
                    </span>
                    <span className={styles.relatedArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              )),
            )}
          </ul>
        </Chapter>
      </article>
      <FinalCta content={CASE_STUDIES_PAGE.finalCta} />
    </PageFrame>
  );
}
