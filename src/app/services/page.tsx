import {
  CompareTable,
  CtaBand,
  FaqList,
  LinkIndex,
  NumberedRows,
  PageIntro,
  Section,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ROUTES } from '@/config/routes';
import { SERVICES_HUB } from '@/content/site/services';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...SERVICES_HUB.seo, path: ROUTES.services });

export default function ServicesPage() {
  const { intro, list, compare, together, faq, cta } = SERVICES_HUB;
  return (
    <SiteFrame>
      <PageIntro crumbs={[{ name: 'Services', path: ROUTES.services }]} {...intro} />
      <Section id="all-services" label="Our services" title="What we do">
        <LinkIndex items={list} />
      </Section>
      <Section id="compare" label={compare.label} title={compare.title} tone="white">
        <CompareTable caption={compare.caption} columns={compare.columns} rows={compare.rows} />
      </Section>
      <Section id="together" label={together.label} title={together.title} split>
        <NumberedRows items={together.rows} compact />
      </Section>
      <Section id="faq" label="Questions" title="Questions about our services" tone="alt" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
