import { SitePreview } from '@/components/visuals/SitePreview';
import { Reveal } from '@/components/ui/Reveal';
import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type WebsiteFeatureContent } from '@/types/sections';

import styles from './WebsiteFeature.module.css';

export interface WebsiteFeatureProps {
  content: WebsiteFeatureContent;
  id: string;
  tone?: SectionTone;
}

/** What a website for this industry needs, beside an example on desktop and phone. */
export function WebsiteFeature({ content, id, tone }: WebsiteFeatureProps) {
  return (
    <Section id={id} intro={content} tone={tone}>
      <div className={styles.grid}>
        <Reveal variant="fade" className={styles.visual}>
          <SitePreview site={content.site} />
          <SitePreview site={content.site} device="phone" className={styles.phone} />
        </Reveal>
        <div>
          <ul className={styles.items}>
            {content.items.map((item) => (
              <li key={item.title}>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.description}</p>
              </li>
            ))}
          </ul>
          <TextLink href={content.link.href} className={styles.link}>
            {content.link.label}
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
