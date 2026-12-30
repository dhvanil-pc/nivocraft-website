import {
  CompareTable,
  CtaBand,
  DocumentOutline,
  FaqList,
  FitList,
  OfferTiles,
  PageIntro,
  ProblemList,
  Section,
  Steps,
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
 * deliverable and a comparison with the build services. The four offers were
 * confirmed by the owner on December 30, 2026; prices are agreed in writing, never shown here.
 */
export default function AiConsultingPage() {
  const { intro, questions, familiar, engagements, deliverable, process, compare, fit, faq, cta } =
    PAGE;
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
        tone="sun"
        aside={
          <div className={`tone-ink ${styles.questions}`}>
            <h2 className={styles.questionsTitle}>{questions.title}</h2>
            <ol className={styles.questionList}>
              {questions.items.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </div>
        }
      />
      <Section id="sound-familiar" title={familiar.title} split>
        <ProblemList items={familiar.items} />
      </Section>
      <Section id="engagements" title={engagements.title} intro={engagements.intro} tone="mist">
        <OfferTiles items={engagements.items} tones={['blue', 'mint', 'coral', 'sky']} />
      </Section>
      <Section
        id="deliverable"
        title={deliverable.title}
        intro={deliverable.intro}
        tone="blue"
        split
      >
        <DocumentOutline {...deliverable.outline} />
      </Section>
      <Section id="process" title={process.title}>
        <Steps steps={process.steps} />
      </Section>
      <Section id="compare" title={compare.title} tone="mist">
        <CompareTable caption={compare.caption} columns={compare.columns} rows={compare.rows} />
      </Section>
      <Section id="fit" title={fit.title}>
        <FitList fit={fit.fit} notFit={fit.notFit} />
      </Section>
      <Section id="faq" title="AI consulting questions" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} tone="mint" />
    </SiteFrame>
  );
}
