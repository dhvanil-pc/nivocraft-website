import { CaseStudyIndex } from '@/components/site/CaseStudyIndex';
import { ArrowLink, BookCall } from '@/components/site/Button';
import {
  CtaBand,
  FaqList,
  FounderNote,
  LinkIndex,
  NumberedRows,
  PageIntro,
  ProblemList,
  Section,
  Steps,
  ToolGroups,
  WorkflowExample,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { FOUNDER } from '@/content/founder';
import { HOME } from '@/content/site/home';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './home.module.css';

export const metadata = createMetadata({ ...HOME.seo, path: ROUTES.home });

/** Home page. Copy lives in src/content/site/home.ts. */
export default function HomePage() {
  const {
    hero,
    heroWorkflow,
    services,
    problems,
    industries,
    work,
    process,
    tools,
    founder,
    faq,
    cta,
  } = HOME;
  return (
    <SiteFrame>
      <JsonLd data={personJsonLd({ name: FOUNDER.name, jobTitle: FOUNDER.role })} />
      <PageIntro
        label={hero.label}
        title={hero.title}
        lede={
          <>
            <p>{hero.lede}</p>
            <p className={styles.audience}>{hero.audience}</p>
          </>
        }
        actions={
          <div className={styles.heroActions}>
            <BookCall />
            <ArrowLink href={ROUTES.services}>See what we do</ArrowLink>
          </div>
        }
        aside={<WorkflowExample {...heroWorkflow} />}
      />

      <Section id="services" label={services.label} title={services.title} intro={services.intro}>
        <NumberedRows items={services.items} />
      </Section>

      <Section
        id="problems"
        label={problems.label}
        title={problems.title}
        intro={problems.intro}
        tone="white"
        split
      >
        <ProblemList items={problems.items} />
      </Section>

      <Section
        id="industries"
        label={industries.label}
        title={industries.title}
        intro={industries.intro}
        headExtra={<ArrowLink href={ROUTES.industries}>All industries</ArrowLink>}
      >
        <LinkIndex items={industries.items} />
      </Section>

      <Section id="work" label={work.label} title={work.title} intro={work.intro} tone="alt">
        <CaseStudyIndex />
      </Section>

      <Section id="process" label={process.label} title={process.title}>
        <Steps steps={process.steps} />
      </Section>

      <Section
        id="tools"
        label={tools.label}
        title={tools.title}
        intro={tools.intro}
        tone="white"
        split
      >
        <ToolGroups groups={tools.groups} note={tools.note} />
      </Section>

      <Section id="founder" label={founder.label} title={founder.title}>
        <FounderNote
          photo={FOUNDER.photo}
          name={FOUNDER.name}
          role={FOUNDER.role}
          paragraphs={founder.paragraphs}
          link={{ label: 'More about NivoCraft', href: ROUTES.about }}
        />
      </Section>

      <Section id="faq" label={faq.label} title={faq.title} tone="alt" split>
        <FaqList items={faq.items} />
      </Section>

      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
