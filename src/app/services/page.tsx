import {
  CompareTable,
  CtaBand,
  FaqList,
  LinkTiles,
  OfferRows,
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
      <Section id="all-services" title="What we do">
        <LinkTiles items={list} />
      </Section>
      <Section id="compare" title={compare.title} tone="mist">
        <CompareTable caption={compare.caption} columns={compare.columns} rows={compare.rows} />
      </Section>
      <Section id="together" title={together.title} tone="blue" split>
        <OfferRows items={together.rows} compact />
      </Section>
      <Section id="faq" title="Questions about our services" split>
        <FaqList items={faq} />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
