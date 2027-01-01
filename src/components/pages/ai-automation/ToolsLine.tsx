import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type AutomationPage } from '@/types/pages/services';

import styles from './Closing.module.css';

/** Supported tools as one sentence, with the two most useful next pages. */
export function ToolsLine({ content }: { content: AutomationPage['tools'] }) {
  return (
    <Section id="tools" tight intro={{ headline: [{ text: content.headline }] }}>
      <p className={`lead ${styles.sentence}`}>{content.sentence}</p>
      <ul className={styles.links}>
        {content.links.map((link) => (
          <li key={link.href}>
            <TextLink href={link.href}>{link.label}</TextLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
