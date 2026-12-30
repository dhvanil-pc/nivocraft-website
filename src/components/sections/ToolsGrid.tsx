import Image from 'next/image';

import { Section } from '@/components/ui/Section';
import { type SectionIntro, type ToolsContent } from '@/types/sections';

import styles from './ToolsGrid.module.css';

/** Channels and tools a build can use, with the conditions stated beside them. */
export function ToolsGrid({ content }: { content: SectionIntro & ToolsContent }) {
  return (
    <Section id="integrations" intro={content} tone="mint" layout="split">
      <h3 className="visually-hidden">{content.label}</h3>
      <ul className={styles.list}>
        {content.items.map((tool) => (
          <li key={tool.name} className={styles.tool}>
            <Image src={tool.icon} alt="" width={28} height={28} />
            {tool.name}
          </li>
        ))}
      </ul>
      <p className={styles.note}>{content.note}</p>
    </Section>
  );
}
