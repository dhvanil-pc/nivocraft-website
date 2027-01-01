import { Ledger } from '@/components/patterns/Ledger';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { type SecurityContent } from '@/types/sections';

export interface SecurityProps {
  content: SecurityContent;
  id?: string;
}

/** Commitments on the sand band, as three ruled columns under the heading. */
export function Security({ content, id = 'data-security' }: SecurityProps) {
  return (
    <Section id={id} intro={content} tone="sand">
      <Reveal>
        <Ledger
          layout="columns"
          titleAs="h3"
          rows={content.items.map((item) => ({
            title: item.title,
            detail: <p>{item.description}</p>,
            icon: <Icon name={item.icon} size={20} />,
          }))}
        />
      </Reveal>
    </Section>
  );
}
