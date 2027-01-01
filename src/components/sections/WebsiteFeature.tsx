import { Ledger } from '@/components/patterns/Ledger';
import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { SitePreview } from '@/components/visuals/SitePreview';
import { type WebsiteFeatureContent } from '@/types/sections';

import styles from './WebsiteFeature.module.css';

export interface WebsiteFeatureProps {
  content: WebsiteFeatureContent;
  id: string;
  tone?: SectionTone;
}

/** What a website for this industry needs: a labelled example, then the parts as a ledger. */
export function WebsiteFeature({ content, id, tone }: WebsiteFeatureProps) {
  return (
    <Section id={id} intro={content} tone={tone}>
      <Reveal variant="fade">
        <figure className={styles.visual}>
          <SitePreview site={content.site} />
          <figcaption className={styles.caption}>Sample, fictional business</figcaption>
        </figure>
      </Reveal>
      <Ledger
        layout="columns"
        titleAs="h3"
        rows={content.items.map((item) => ({
          title: item.title,
          detail: <p>{item.description}</p>,
        }))}
      />
      <TextLink href={content.link.href} className={styles.link}>
        {content.link.label}
      </TextLink>
    </Section>
  );
}
