import Image from 'next/image';
import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { SolutionPreview } from '@/components/sections/SolutionPreview';
import { ArrowLink } from '@/components/site/Button';
import {
  CtaBand,
  Facts,
  NumberedRows,
  PageIntro,
  Section,
  TickList,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { LumenPreview } from '@/components/visuals/LumenPreview';
import { ROUTES } from '@/config/routes';
import { getCaseStudy, getPublishedCaseStudies } from '@/content/case-studies';
import { CASE_STUDIES_HUB } from '@/content/site/case-studies';
import { getOfferings, getService } from '@/content/services';
import { caseStudyJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

/** Only published studies exist as pages; every other slug, drafts included, is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return createMetadata({ ...study.seo, path: ROUTES.caseStudy(study.slug) });
}

/** Case study template: label and disclosure first, then problem, build, steps and evidence. */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const path = ROUTES.caseStudy(study.slug);
  const [name] = study.title.split(': ');
  const services = study.relatedServices.flatMap(({ service, offeringIds }) =>
    getOfferings(service, offeringIds).map((offering) => ({
      label: offering.name,
      href: ROUTES.service(service, offering.id),
    })),
  );

  return (
    <SiteFrame>
      <JsonLd
        data={caseStudyJsonLd({
          name: study.title,
          description: study.disclosure,
          path,
          about: study.industry,
        })}
      />
      <PageIntro
        crumbs={[
          { name: 'Case Studies', path: ROUTES.caseStudies },
          { name: name ?? study.title, path },
        ]}
        label={study.label}
        title={study.title}
        lede={<p>{study.summary}</p>}
        actions={
          <p className={styles.disclosure}>
            <strong>{study.label}.</strong> {study.disclosure}
          </p>
        }
        aside={
          'illustration' in study.featured ? (
            <figure className={styles.figure}>
              <LumenPreview />
              <figcaption>Drawn preview of the fictional clinic’s website.</figcaption>
            </figure>
          ) : undefined
        }
      />

      <Section id="overview" label="Overview" title="Why this project exists" split>
        <div className="prose">
          {study.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.factsWrap}>
          <Facts
            items={[
              { term: 'Type', value: study.label },
              { term: 'Industry', value: study.industry },
              { term: 'Service', value: getService(study.category).name.replace(' & ', ' ') },
              { term: 'Tools', value: study.tools.join(', ') },
            ]}
          />
        </div>
      </Section>

      <Section id="challenges" label="The problem" title="What had to be solved" tone="white" split>
        <TickList items={study.challenges} />
      </Section>

      <Section id="solution" label="What we built" title="The parts of the system">
        <NumberedRows
          items={study.solution.map((item) => ({ title: item.title, text: item.description }))}
        />
      </Section>

      {study.previews.length > 0 && (
        <Section
          id="screens"
          label="Example screens"
          title="How it looks in use"
          intro="Example screens with fictional people and dates."
          tone="alt"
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
        <Section id="screenshots" label="Screenshots" title="Inside the site" tone="alt">
          <ul className={styles.screenshots}>
            {study.screenshots.map(({ caption, ...image }) => (
              <li key={image.src}>
                <Image
                  {...image}
                  alt={image.alt}
                  sizes="(min-width: 64rem) 560px, 100vw"
                  className={styles.screenshot}
                />
                <p className={styles.caption}>{caption}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="implementation" label="How it was done" title="The steps we took" split>
        <NumberedRows
          compact
          items={study.implementation.map((item) => ({
            title: item.title,
            text: item.description,
          }))}
        />
      </Section>

      {study.outcomes.length > 0 && (
        <Section
          id="outcomes"
          label="What we measured"
          title="Measured results"
          intro={study.outcomesNote}
          tone="white"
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

      <Section id="related" label="Services used" title="Services behind this project" split>
        <ul className={styles.related}>
          {services.map((service) => (
            <li key={service.href}>
              <ArrowLink href={service.href}>{service.label}</ArrowLink>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={CASE_STUDIES_HUB.cta.title} text={CASE_STUDIES_HUB.cta.text} />
    </SiteFrame>
  );
}
