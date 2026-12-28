import {
  AboutFounder,
  AboutProblems,
  AboutServices,
  AboutStory,
  AboutValues,
  AboutWhy,
} from '@/components/pages/AboutSections';
import { PageFrame } from '@/components/layout/PageFrame';
import { DefinitionList } from '@/components/sections/DefinitionList';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { PageHero } from '@/components/sections/PageHero';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { ABOUT } from '@/content/about';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...ABOUT.seo, path: ROUTES.about });

export default function AboutPage() {
  const { founder } = ABOUT.hero;
  return (
    <PageFrame>
      <JsonLd
        data={personJsonLd({
          name: founder.name,
          jobTitle: founder.role,
          sameAs: founder.linkedin ? [founder.linkedin.href] : undefined,
        })}
      />
      <PageHero
        content={ABOUT.hero}
        breadcrumbs={[{ name: 'About Us', path: ROUTES.about }]}
        visual={<AboutFounder founder={founder} />}
      />
      <AboutStory story={ABOUT.story} mission={ABOUT.mission} />
      <AboutServices content={ABOUT.services} />
      <AboutProblems content={ABOUT.problems} />
      <DefinitionList
        content={{
          headline: [{ text: ABOUT.approach.title }],
          description: ABOUT.approach.description,
          items: ABOUT.approach.items,
        }}
        id="approach"
      />
      <HowItWorks content={ABOUT.howItWorks} />
      <AboutWhy content={ABOUT.why} />
      <AboutValues content={ABOUT.values} />
      <FinalCta content={ABOUT.finalCta} />
    </PageFrame>
  );
}
