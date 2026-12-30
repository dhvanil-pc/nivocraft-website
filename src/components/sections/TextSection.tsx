import { Section, type SectionTone } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type LinkItem } from '@/types/content';
import { type SectionIntro } from '@/types/sections';

import styles from './TextSection.module.css';

export interface TextSectionProps {
  id: string;
  content: SectionIntro & { paragraphs: string[]; link?: LinkItem };
  tone?: SectionTone;
}

/** Heading on the left, plain paragraphs on the right. */
export function TextSection({ id, content, tone }: TextSectionProps) {
  return (
    <Section id={id} intro={content} tone={tone} layout="split">
      <div className={styles.text}>
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {content.link && <TextLink href={content.link.href}>{content.link.label}</TextLink>}
      </div>
    </Section>
  );
}
