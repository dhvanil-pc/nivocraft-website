import {
  CtaBand,
  FaqList,
  NumberedRows,
  PageIntro,
  ProblemList,
  Section,
  WorkflowExample,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { HVAC_PAGE as PAGE } from '@/content/site/industries';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.industry('hvac');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'hvac' });

export default function HvacPage() {
  const { intro, workflow, problems, services, safety, faq, cta } = PAGE;
  return (
    <SiteFrame>
      <JsonLd
        data={serviceJsonLd({
          name: 'AI automation and websites for HVAC companies',
          description: PAGE.seo.description,
          path,
          serviceType: 'AI automation and website development',
          audience: 'HVAC companies',
        })}
      />
      <PageIntro
        crumbs={[
          { name: 'Industries', path: ROUTES.industries },
          { name: 'HVAC Companies', path },
        ]}
        {...intro}
        aside={<WorkflowExample {...workflow} />}
      />
      <Section id="gaps" label={problems.label} title={problems.title} tone="white" split>
        <ProblemList items={problems.items} />
      </Section>
      <Section id="what-we-set-up" label={services.label} title={services.title}>
        <NumberedRows items={services.items} />
      </Section>
      <Section
        id="safety"
        label={safety.label}
        title={safety.title}
        intro={safety.intro}
        tone="alt"
        split
      >
        <ProblemList items={safety.items} />
      </Section>
      <Section id="faq" label="Questions" title="Questions from HVAC owners" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
