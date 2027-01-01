import Image from 'next/image';
import { type ReactNode } from 'react';

import { LumenPreview } from '@/components/visuals/LumenPreview';
import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { getCaseStudies } from '@/content/case-studies';
import { getService } from '@/content/services';
import { type CaseStudy } from '@/types/content';
import { type CaseStudiesIntro } from '@/types/sections';

import styles from './CaseStudyCards.module.css';

/** Picture for a study: its screenshot, or the illustration drawn for it. */
export function CaseStudyVisual({ study, priority }: { study: CaseStudy; priority?: boolean }) {
  if ('illustration' in study.featured) return <LumenPreview />;
  const { src, alt, width, height } = study.featured.image;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes="(min-width: 1024px) 640px, 100vw"
      className={styles.screenshot}
    />
  );
}

export function CaseStudyCard({
  study,
  headingLevel: Heading = 'h3',
}: {
  study: CaseStudy;
  headingLevel?: 'h2' | 'h3';
}) {
  return (
    <article className={styles.card}>
      <div className={styles.visual}>
        <CaseStudyVisual study={study} />
      </div>
      <div className={styles.copy}>
        <p className={styles.label}>{study.label}</p>
        <Heading className={styles.title}>{study.title}</Heading>
        <p className={styles.meta}>
          {study.industry} · {getService(study.category).name}
        </p>
        <p className={styles.text}>{study.summary}</p>
        <TextLink href={ROUTES.caseStudy(study.slug)}>
          {study.category === 'ai-automation' ? 'See the demonstration' : 'Read the case study'}
        </TextLink>
      </div>
    </article>
  );
}

/** Featured studies on another page. Renders nothing if none of them is published. */
export function CaseStudies({
  content,
  tone,
  children,
}: {
  content: CaseStudiesIntro;
  tone?: SectionTone;
  /** Shown beneath the cards, in the same section. */
  children?: ReactNode;
}) {
  const studies = getCaseStudies(content.slugs);
  if (studies.length === 0) return null;

  return (
    <Section id="case-studies" intro={content} tone={tone}>
      <div className={styles.list}>
        {studies.map((study) => (
          <Reveal key={study.slug}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
      {content.link && (
        <p className={styles.more}>
          <TextLink href={content.link.href}>{content.link.label}</TextLink>
        </p>
      )}
      {children}
    </Section>
  );
}
