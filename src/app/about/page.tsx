import {
  CtaBand,
  Facts,
  FounderNote,
  NumberedRows,
  PageIntro,
  Section,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { FOUNDER } from '@/content/founder';
import { ABOUT_PAGE as PAGE } from '@/content/site/about';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...PAGE.seo, path: ROUTES.about });

export default function AboutPage() {
  const { intro, facts, story, principles, founder, cta } = PAGE;
  return (
    <SiteFrame>
      <JsonLd
        data={personJsonLd({
          name: FOUNDER.name,
          jobTitle: FOUNDER.role,
          sameAs: FOUNDER.linkedin ? [FOUNDER.linkedin.href] : undefined,
        })}
      />
      <PageIntro crumbs={[{ name: 'About', path: ROUTES.about }]} {...intro} />
      <section className="band" aria-label="Company facts">
        <div className="wrap">
          <Facts items={facts} />
        </div>
      </section>
      <Section id="story" label={story.label} title={story.title} split>
        <div className="prose">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section id="principles" label={principles.label} title={principles.title} tone="white">
        <NumberedRows items={principles.items} />
      </Section>
      <Section id="founder" label={founder.label} title={founder.title}>
        <FounderNote
          photo={FOUNDER.photo}
          name={FOUNDER.name}
          role={FOUNDER.role}
          paragraphs={founder.paragraphs}
          link={{ label: `Email ${FOUNDER.email}`, href: `mailto:${FOUNDER.email}` }}
        />
      </Section>
      <CtaBand title={cta.title} text={cta.text} />
    </SiteFrame>
  );
}
