import Link from 'next/link';

import {
  CtaBand,
  FaqList,
  OfferRows,
  PageIntro,
  ProblemList,
  Section,
  TickList,
  WorkflowExample,
} from '@/components/site/blocks';
import { WorkCards } from '@/components/site/WorkCards';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { AI_AUTOMATION_PAGE as PAGE } from '@/content/site/services';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.service('ai-automation');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'ai-automation' });

export default function AiAutomationPage() {
  const { intro, workflow, offerings, deliverables, limits, faq, cta } = PAGE;
  return (
    <SiteFrame>
      <JsonLd
        data={serviceJsonLd({
          name: PAGE.serviceName,
          description: PAGE.seo.description,
          path,
          serviceType: PAGE.serviceType,
          offerings: offerings.items.map((item) => ({
            name: item.title,
            path: `${path}#${item.id}`,
          })),
        })}
      />
      <PageIntro
        crumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Automation', path },
        ]}
        {...intro}
        tone="mint"
        aside={<WorkflowExample {...workflow} />}
      />
      <Section id="what-we-automate" title={offerings.title} intro={offerings.intro}>
        <OfferRows items={offerings.items} />
      </Section>
      <Section id="included" title={deliverables.title} tone="sky" split>
        <TickList items={deliverables.items} />
      </Section>
      <Section id="limits" title={limits.title} split>
        <ProblemList items={limits.items} />
      </Section>
      <Section
        id="examples"
        title="A demonstration you can open"
        intro="Lumen Aesthetics is a fictional med spa we built to show a complete AI front desk, step by step."
        tone="ink"
        headExtra={
          <p className="muted">
            Industry examples: <Link href={ROUTES.industry('med-spas')}>med spas</Link> and{' '}
            <Link href={ROUTES.industry('hvac')}>HVAC companies</Link>. Not sure what to automate
            first? Start with <Link href={ROUTES.service('ai-consulting')}>AI consulting</Link>.
          </p>
        }
      >
        <WorkCards slugs={['lumen-aesthetics']} />
      </Section>
      <Section id="faq" title="AI automation questions" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
