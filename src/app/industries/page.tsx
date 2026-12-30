import { CtaBand, LinkTiles, PageIntro, Section } from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { ROUTES } from '@/config/routes';
import { INDUSTRIES_HUB as PAGE } from '@/content/site/industries';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.industries });

export default function IndustriesPage() {
  return (
    <SiteFrame>
      <PageIntro crumbs={[{ name: 'Industries', path: ROUTES.industries }]} {...PAGE.intro} />
      <Section id="industries" title="Choose your industry">
        <LinkTiles items={PAGE.items} />
      </Section>
      <Section id="other" title={PAGE.other.title} tone="sky" split>
        <div className="prose">
          <p>{PAGE.other.text}</p>
        </div>
      </Section>
      <CtaBand title={PAGE.cta.title} text={PAGE.cta.text} />
    </SiteFrame>
  );
}
