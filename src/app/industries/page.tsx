import { CtaBand, LinkIndex, PageIntro, Section } from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ROUTES } from '@/config/routes';
import { INDUSTRIES_HUB as PAGE } from '@/content/site/industries';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.industries });

export default function IndustriesPage() {
  return (
    <SiteFrame>
      <PageIntro crumbs={[{ name: 'Industries', path: ROUTES.industries }]} {...PAGE.intro} />
      <Section id="industries" label="Industries we serve" title="Choose your industry">
        <LinkIndex items={PAGE.items} />
      </Section>
      <Section
        id="other"
        label={PAGE.other.label}
        title={PAGE.other.title}
        tone="white"
        intro={<p>{PAGE.other.text}</p>}
      />
      <CtaBand title={PAGE.cta.title} text={PAGE.cta.text} />
    </SiteFrame>
  );
}
