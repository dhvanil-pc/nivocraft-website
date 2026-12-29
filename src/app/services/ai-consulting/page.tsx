import Link from 'next/link';

import {
  CompareTable,
  CtaBand,
  DocumentOutline,
  FaqList,
  FitList,
  NumberedRows,
  PageIntro,
  ProblemList,
  Section,
  Steps,
  TickList,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { AI_CONSULTING_PAGE as PAGE } from '@/content/site/services';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

const path = ROUTES.service('ai-consulting');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'ai-consulting' });

/**
 * AI Consulting. Its own layout on purpose: questions first, then engagements, the written
 * deliverable and a comparison with the build services. Scope is modest and not yet confirmed by
 * the owner, so it carries no prices or promised results.
 */
export default function AiConsultingPage() {
  const {
    intro,
    questions,
    familiar,
    engagements,
    deliverable,
    process,
    compare,
    fit,
    data,
    faq,
    cta,
  } = PAGE;
  return (
    <SiteFrame>
      <JsonLd
        data={serviceJsonLd({
          name: PAGE.serviceName,
          description: PAGE.seo.description,
          path,
          serviceType: PAGE.serviceType,
          audience: 'Small and mid-sized U.S. service businesses',
          offerings: engagements.items.map((item) => ({
            name: item.title,
            path: `${path}#${item.id}`,
          })),
        })}
      />
      <PageIntro
        crumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Consulting', path },
        ]}
        {...intro}
        aside={
          <div className={styles.questions}>
            <h2 className={styles.questionsTitle}>{questions.title}</h2>
            <ol className={styles.questionList}>
              {questions.items.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </div>
        }
      />
      <Section id="sound-familiar" label={familiar.label} title={familiar.title} tone="white" split>
        <ProblemList items={familiar.items} />
      </Section>
      <Section
        id="engagements"
        label={engagements.label}
        title={engagements.title}
        intro={engagements.intro}
      >
        <NumberedRows items={engagements.items} />
      </Section>
      <Section
        id="deliverable"
        label={deliverable.label}
        title={deliverable.title}
        intro={deliverable.intro}
        tone="alt"
        split
      >
        <DocumentOutline {...deliverable.outline} />
      </Section>
      <Section id="process" label={process.label} title={process.title}>
        <Steps steps={process.steps} />
      </Section>
      <Section id="compare" label={compare.label} title={compare.title} tone="white">
        <CompareTable caption={compare.caption} columns={compare.columns} rows={compare.rows} />
      </Section>
      <Section id="fit" label={fit.label} title={fit.title}>
        <FitList fit={fit.fit} notFit={fit.notFit} />
      </Section>
      <Section
        id="data"
        label={data.label}
        title={data.title}
        tone="alt"
        split
        headExtra={
          <p className="muted">
            Working with patient information? See how we approach it for{' '}
            <Link href={ROUTES.industry('med-spas')}>med spas</Link>.
          </p>
        }
      >
        <TickList items={data.items} />
      </Section>
      <Section id="faq" label="Questions" title="AI consulting questions" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
