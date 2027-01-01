import { Screenshot } from '@/components/patterns/Screenshot';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type ProofContent } from '@/types/pages/services';

import styles from './Closing.module.css';

/** One real screen from client work. It is an inbox, not an automation, and says so. */
export function CaseStudyProof({ content }: { content: ProofContent }) {
  return (
    <Section
      id="case-study"
      intro={{
        eyebrow: content.label,
        headline: [{ text: content.headline }],
        description: content.description,
      }}
    >
      <figure className={styles.figure}>
        <Screenshot
          shot={{ ...content.image, phoneCrop: content.phoneCrop }}
          sizes="(min-width: 1024px) 960px, 92vw"
        />
        <figcaption className={styles.caption}>{content.caption}</figcaption>
      </figure>
      <TextLink href={content.link.href}>{content.link.label}</TextLink>
    </Section>
  );
}
