import {
  CtaBand,
  Facts,
  FounderNote,
  OfferRows,
  PageIntro,
  Portrait,
  Section,
} from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { FOUNDER } from '@/content/founder';
import { ABOUT_PAGE as PAGE } from '@/content/site/about';
import { personJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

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
      <PageIntro
        crumbs={[{ name: 'About', path: ROUTES.about }]}
        {...intro}
        tone="coral"
        aside={<Portrait photo={FOUNDER.photo} priority />}
      />
      <section className={`tone-ink ${styles.facts}`} aria-label="Company facts">
        <div className="wrap">
          <Facts items={facts} />
        </div>
      </section>
      <Section id="story" title={story.title} split>
        <div className="prose">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section id="principles" title={principles.title} tone="mist">
        <OfferRows items={principles.items} />
      </Section>
      <Section id="founder" title={founder.title} tone="mint" split>
        <FounderNote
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
