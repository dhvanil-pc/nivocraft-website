import Link from 'next/link';

import { ArrowLink } from '@/components/site/Button';
import {
  CtaBand,
  FaqList,
  NumberedRows,
  PageIntro,
  ProblemList,
  Section,
  TickList,
  WorkflowExample,
} from '@/components/site/blocks';
import { CaseStudyIndex } from '@/components/site/CaseStudyIndex';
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
        aside={<WorkflowExample {...workflow} />}
      />
      <Section
        id="what-we-automate"
        label={offerings.label}
        title={offerings.title}
        intro={offerings.intro}
      >
        <NumberedRows items={offerings.items} />
      </Section>
      <Section
        id="included"
        label={deliverables.label}
        title={deliverables.title}
        tone="white"
        split
      >
        <TickList items={deliverables.items} />
      </Section>
      <Section id="limits" label={limits.label} title={limits.title} split>
        <ProblemList items={limits.items} />
      </Section>
      <Section
        id="examples"
        label="See it working"
        title="A demonstration you can open"
        intro="Lumen Aesthetics is a fictional med spa we built to show a complete AI front desk, step by step."
        tone="alt"
        headExtra={
          <p>
            Planning first? See{' '}
            <ArrowLink href={ROUTES.service('ai-consulting')}>AI consulting</ArrowLink>
          </p>
        }
      >
        <CaseStudyIndex slugs={['lumen-aesthetics']} />
      </Section>
      <Section
        id="industries"
        label="Industries"
        title="Automation for your industry"
        intro={
          <p>
            See what we automate for <Link href={ROUTES.industry('med-spas')}>med spas</Link> and{' '}
            <Link href={ROUTES.industry('hvac')}>HVAC companies</Link>, including the tools each one
            usually runs on.
          </p>
        }
      />
      <Section id="faq" label="Questions" title="AI automation questions" tone="white" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
