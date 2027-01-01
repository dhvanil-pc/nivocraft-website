import { Check } from 'lucide-react';

import { Section } from '@/components/ui/Section';
import { type WebsitePage } from '@/types/pages/services';

import styles from './Website.module.css';

export function IncludedList({ content }: { content: WebsitePage['included'] }) {
  return (
    <Section
      id="included"
      intro={{ headline: [{ text: content.headline }], description: content.description }}
    >
      <ul className={styles.checklist}>
        {content.items.map((item) => (
          <li key={item}>
            <Check aria-hidden="true" width={18} height={18} />
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
