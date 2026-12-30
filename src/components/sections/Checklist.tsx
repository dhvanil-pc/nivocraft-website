import { Check, CircleAlert } from 'lucide-react';

import { Section, type SectionTone } from '@/components/ui/Section';
import { cx } from '@/lib/utils/cx';
import { type ChecklistContent } from '@/types/sections';

import styles from './Checklist.module.css';

export interface ChecklistProps {
  content: ChecklistContent;
  id: string;
  tone?: SectionTone;
  /** The list names problems, so it gets a notice sign instead of a check mark. */
  issues?: boolean;
}

/** What is included, or what had to be solved, as short statements beside the heading. */
export function Checklist({ content, id, tone = 'mint', issues }: ChecklistProps) {
  return (
    <Section id={id} intro={content} tone={tone} layout="split">
      <ul className={cx(styles.list, tone === 'navy' && styles.dark)}>
        {content.items.map((item) => (
          <li key={item}>
            <span className={cx(styles.mark, issues && styles.issue)}>
              {issues ? (
                <CircleAlert aria-hidden="true" width={16} height={16} strokeWidth={2.25} />
              ) : (
                <Check aria-hidden="true" width={16} height={16} strokeWidth={3} />
              )}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
