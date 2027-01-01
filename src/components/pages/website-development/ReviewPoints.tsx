import { Blueprint } from '@/components/patterns/Blueprint';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type WebsitePage } from '@/types/pages/services';

import styles from './Website.module.css';

/** Night band: what the owner signs off, then the tools behind the build. */
export function ReviewPoints({ content }: { content: WebsitePage['review'] }) {
  return (
    <Section id="review" tone="night" intro={{ headline: [{ text: content.headline }] }}>
      <Blueprint
        nodes={content.items.map((item, index) => ({ label: `0${index + 1}`, title: item }))}
      />
      <p className={styles.stack}>{content.stack}</p>
      <TextLink href={content.link.href}>{content.link.label}</TextLink>
    </Section>
  );
}
