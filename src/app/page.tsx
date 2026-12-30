import { BookCall, TextLink } from '@/components/site/Button';
import {
  CtaBand,
  FaqList,
  FounderNote,
  HomeHero,
  LinkTiles,
  ProblemThread,
  Section,
  ServicePanels,
  Steps,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { WorkCards } from '@/components/site/WorkCards';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { FOUNDER } from '@/content/founder';
import { HOME } from '@/content/site/home';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...HOME.seo, path: ROUTES.home });

/** Home page. Copy lives in src/content/site/home.ts. */
export default function HomePage() {
  const { hero, heroWorkflow, services, problems, industries, work, process, founder, faq, cta } =
    HOME;
  return (
    <SiteFrame>
      <JsonLd data={personJsonLd({ name: FOUNDER.name, jobTitle: FOUNDER.role })} />
      <HomeHero
        title={hero.title}
        lede={
          <>
            <p>{hero.lede}</p>
            <p>{hero.audience}</p>
          </>
        }
        actions={<BookCall />}
        workflow={heroWorkflow}
      />

      <Section id="services" title={services.title} intro={services.intro}>
        <ServicePanels items={services.items} />
      </Section>

      <Section id="problems" title={problems.title} intro={problems.intro} tone="sky">
        <ProblemThread items={problems.items} />
      </Section>

      <Section
        id="industries"
        title={industries.title}
        intro={industries.intro}
        headExtra={<TextLink href={ROUTES.industries}>All industries</TextLink>}
      >
        <LinkTiles items={industries.items} />
      </Section>

      <Section id="work" title={work.title} intro={work.intro} tone="ink">
        <WorkCards />
      </Section>

      <Section id="process" title={process.title}>
        <Steps steps={process.steps} />
      </Section>

      <Section id="founder" title={founder.title} tone="coral">
        <FounderNote
          photo={FOUNDER.photo}
          name={FOUNDER.name}
          role={FOUNDER.role}
          paragraphs={founder.paragraphs}
          link={{ label: 'More about NivoCraft', href: ROUTES.about }}
        />
      </Section>

      <Section id="faq" title={faq.title} split>
        <FaqList items={faq.items} />
      </Section>

      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
