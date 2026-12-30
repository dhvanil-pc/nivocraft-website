import { PageFrame } from '@/components/layout/PageFrame';
import { AboutFacts, AboutFounder } from '@/components/pages/AboutSections';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageHero } from '@/components/sections/PageHero';
import { Security } from '@/components/sections/Security';
import { TextSection } from '@/components/sections/TextSection';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { ABOUT as PAGE } from '@/content/about';
import { FOUNDER } from '@/content/founder';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.about });

export default function AboutPage() {
  return (
    <PageFrame>
      <JsonLd
        data={personJsonLd({
          name: FOUNDER.name,
          jobTitle: FOUNDER.role,
          sameAs: FOUNDER.linkedin ? [FOUNDER.linkedin.href] : undefined,
        })}
      />
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[{ name: 'About Us', path: ROUTES.about }]}
        visual={<AboutFounder founder={FOUNDER} />}
      />
      <AboutFacts items={PAGE.facts} />
      <TextSection id="story" content={PAGE.story} />
      <Security content={PAGE.principles} id="principles" />
      <TextSection id="founder" content={PAGE.founder} tone="mint" />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
