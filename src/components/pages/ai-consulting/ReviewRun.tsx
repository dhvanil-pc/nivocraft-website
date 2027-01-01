import { Blueprint } from '@/components/patterns/Blueprint';
import { Section } from '@/components/ui/Section';
import { type ConsultingContent } from '@/types/pages/lane-c';

/** Night band: the steps of an opportunity review. */
export function ReviewRun({ content }: { content: ConsultingContent['process'] }) {
  return (
    <Section id="process" tone="night" intro={{ headline: [{ text: content.headline }] }}>
      <Blueprint label={content.label} nodes={content.steps} />
    </Section>
  );
}
