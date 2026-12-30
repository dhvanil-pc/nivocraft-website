import Link from 'next/link';

import {
  CtaBand,
  FaqList,
  NumberedRows,
  PageIntro,
  Section,
  Steps,
  TickList,
  ToolGroups,
} from '@/components/site/blocks';
import { CaseStudyIndex } from '@/components/site/CaseStudyIndex';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { WEBSITE_PAGE as PAGE } from '@/content/site/services';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.service('website-development');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'website-development' });

export default function WebsiteDevelopmentPage() {
  const { intro, included, offerings, process, stack, faq, cta } = PAGE;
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
          { name: 'Website Development', path },
        ]}
        {...intro}
      />
      <Section
        id="included"
        label={included.label}
        title={included.title}
        intro={included.intro}
        tone="white"
        split
      >
        <TickList items={included.items} />
      </Section>
      <Section id="what-we-build" label={offerings.label} title={offerings.title}>
        <NumberedRows items={offerings.items} />
      </Section>
      <Section id="process" label={process.label} title={process.title} tone="alt">
        <Steps steps={process.steps} />
      </Section>
      <Section id="stack" label={stack.label} title={stack.title} split>
        <ToolGroups groups={stack.groups} note={stack.note} />
      </Section>
      <Section
        id="work"
        label="Our own site"
        title="See how we build"
        intro={
          <p>
            Our own website is built the way we build for clients. Read how it was planned and
            tested, then click around it yourself. Need the site to book and follow up too? See{' '}
            <Link href={ROUTES.service('ai-automation')}>AI automation</Link>.
          </p>
        }
        tone="white"
      >
        <CaseStudyIndex slugs={['nivocraft-website']} />
      </Section>
      <Section id="faq" label="Questions" title="Website development questions" tone="alt" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
