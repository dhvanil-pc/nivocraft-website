import { Blueprint } from '@/components/patterns/Blueprint';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { type AutomationPage } from '@/types/pages/services';

/** Night band: one workflow drawn step by step. */
export function WorkflowBand({ content }: { content: AutomationPage['workflow'] }) {
  return (
    <Section id="workflow" tone="night" intro={{ headline: [{ text: content.headline }] }}>
      <Blueprint
        label={content.label}
        nodes={content.steps.map((step, index) => ({
          label: step.title,
          detail: step.detail,
          icon: <Icon name={step.icon} size={20} />,
          now: index === content.steps.length - 2,
        }))}
      />
    </Section>
  );
}
