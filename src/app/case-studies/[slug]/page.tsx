import Image from 'next/image';
import Link from 'next/link';
import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudyVisual } from '@/components/sections/CaseStudyCards';
import { DefinitionList } from '@/components/sections/DefinitionList';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageHero } from '@/components/sections/PageHero';
import { SolutionPreview } from '@/components/sections/SolutionPreview';
import { JsonLd } from '@/components/shared/JsonLd';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { ROUTES } from '@/config/routes';
import { getCaseStudy, getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_PAGE } from '@/content/case-studies/overview';
import { getOfferings, getService } from '@/content/services';
import { caseStudyJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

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

/** Reusable case study template. Sections without content are left out. */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const path = ROUTES.caseStudy(study.slug);
  const [name, subtitle] = study.title.split(': ');

  return (
    <PageFrame>
      <JsonLd
        data={caseStudyJsonLd({
          name: study.title,
          description: study.disclosure,
          path,
          about: study.industry,
        })}
      />
      <PageHero
        content={{
          headline: [{ text: `${name}: ` }, { text: subtitle ?? '', accent: true }],
          description: study.summary,
        }}
        breadcrumbs={[
          { name: 'Case Studies', path: ROUTES.caseStudies },
          { name: name ?? study.title, path },
        ]}
        visual={<CaseStudyVisual study={study} priority />}
      >
        <p className={styles.disclosure}>
          <strong>{study.label}.</strong> {study.disclosure}
        </p>
      </PageHero>

      <Section id="overview" intro={{ headline: [{ text: 'Overview' }] }} layout="split">
        <div className={styles.prose}>
          {study.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Industry</dt>
            <dd>{study.industry}</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>{getService(study.category).name}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{study.tools.join(', ')}</dd>
          </div>
        </dl>
        <h3 className={styles.subheading}>The challenges</h3>
        <ul className={styles.challenges}>
          {study.challenges.map((challenge) => (
            <li key={challenge}>{challenge}</li>
          ))}
        </ul>
      </Section>

      <DefinitionList
        id="solution"
        tone="mint"
        content={{ headline: [{ text: 'What we built' }], items: study.solution }}
      />

      {study.previews.length > 0 && (
        <Section
          id="screens"
          intro={{
            headline: [{ text: 'How it looks in use' }],
            description: 'Example screens with fictional people and dates.',
          }}
        >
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
        </Section>
      )}

      {study.screenshots.length > 0 && (
        <Section id="screens" intro={{ headline: [{ text: 'Inside the site' }] }}>
          <ul className={styles.screenshots}>
            {study.screenshots.map(({ caption, ...image }) => (
              <li key={image.src}>
                <Image
                  {...image}
                  alt={image.alt}
                  sizes="(min-width: 900px) 580px, 100vw"
                  className={styles.screenshot}
                />
                <p className={styles.caption}>{caption}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section
        id="implementation"
        intro={{ headline: [{ text: 'How it was done' }] }}
        tone="navy"
        layout="split"
      >
        <ol className={styles.steps}>
          {study.implementation.map((step) => (
            <li key={step.title}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {study.outcomes.length > 0 && (
        <Section
          id="outcomes"
          intro={{ headline: [{ text: 'What we measured' }], description: study.outcomesNote }}
        >
          <dl className={styles.outcomes}>
            {study.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <dt>{outcome.label}</dt>
                <dd>{outcome.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section
        id="related-services"
        intro={{ headline: [{ text: 'Services used in this project' }] }}
        tone="tint"
      >
        <ul className={styles.related}>
          {study.relatedServices.flatMap(({ service, offeringIds }) =>
            getOfferings(service, offeringIds).map((offering) => (
              <li key={offering.id}>
                <Link href={ROUTES.service(service, offering.id)}>
                  <Icon name={offering.icon} size={22} />
                  <span>
                    <b>{offering.name}</b>
                    <span>{offering.summary}</span>
                  </span>
                </Link>
              </li>
            )),
          )}
        </ul>
      </Section>
      <FinalCta content={CASE_STUDIES_PAGE.finalCta} />
    </PageFrame>
  );
}
