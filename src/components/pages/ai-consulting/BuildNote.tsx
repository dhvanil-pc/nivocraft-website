import Link from 'next/link';

import { type ConsultingContent } from '@/types/pages/lane-c';

import styles from './BuildNote.module.css';

/** One sentence pointing to the services that build things. */
export function BuildNote({ content }: { content: ConsultingContent['build'] }) {
  const [first, second] = content.links;
  return (
    <div className={styles.note}>
      <p>
        {content.lead} <Link href={first.href}>{first.label}</Link> or{' '}
        <Link href={second.href}>{second.label}</Link>.
      </p>
    </div>
  );
}
