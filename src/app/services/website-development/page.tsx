import Link from 'next/link';

import {
  CtaBand,
  FaqList,
  OfferRows,
  PageIntro,
  Section,
  Steps,
  TickList,
  ToolGroups,
} from '@/components/site/blocks';
import { WebsiteArt } from '@/components/site/art';
import { WorkCards } from '@/components/site/WorkCards';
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
        tone="blue"
        aside={<WebsiteArt />}
      />
      <Section id="included" title={included.title} intro={included.intro} tone="mist" split>
        <TickList items={included.items} />
      </Section>
      <Section id="what-we-build" title={offerings.title}>
        <OfferRows items={offerings.items} />
      </Section>
      <Section id="process" title={process.title} tone="sky">
        <Steps steps={process.steps} />
      </Section>
      <Section id="stack" title={stack.title} split>
        <ToolGroups groups={stack.groups} note={stack.note} />
      </Section>
      <Section
        id="work"
        title="See how we build"
        intro={
          <p>
            Our own website is built the way we build for clients. Read how it was planned and
            tested, then click around it yourself. Need the site to book and follow up too? See{' '}
            <Link href={ROUTES.service('ai-automation')}>AI automation</Link>.
          </p>
        }
        tone="ink"
      >
        <WorkCards slugs={['nivocraft-website']} />
      </Section>
      <Section id="faq" title="Website development questions" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
