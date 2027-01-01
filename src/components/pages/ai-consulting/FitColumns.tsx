import Link from 'next/link';

import { Section } from '@/components/ui/Section';
import { type ConsultingContent } from '@/types/pages/lane-c';

import styles from './Consulting.module.css';

/** Who consulting suits and who should go elsewhere, with the way to the build services. */
export function FitColumns({
  content,
  build,
}: {
  content: ConsultingContent['fit'];
  build: ConsultingContent['build'];
}) {
  const [first, second] = build.links;
  return (
    <Section id="fit" tone="sand" intro={{ headline: [{ text: content.headline }] }}>
      <div className={styles.columns}>
        {[content.fit, content.notFit].map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className={styles.rows}>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className={styles.build}>
        {build.lead} <Link href={first.href}>{first.label}</Link> or{' '}
        <Link href={second.href}>{second.label}</Link>.
      </p>
    </Section>
  );
}
