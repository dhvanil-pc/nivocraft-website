import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { staggerDelay } from '@/lib/utils/stagger';
import { type HowItWorksContent } from '@/types/sections';

import styles from './HowItWorks.module.css';

export interface HowItWorksProps {
  content: HowItWorksContent;
}

/** The steps from the first call to launch, as stops on one rail. */
export function HowItWorks({ content }: HowItWorksProps) {
  return (
    <Section id="how-it-works" intro={content}>
      <ol className={styles.steps}>
        {content.steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={staggerDelay(index)} className={styles.step}>
            <span className={`mono ${styles.number}`} aria-hidden="true">
              {index + 1}
            </span>
            <h3 className={styles.title}>
              <span className="visually-hidden">Step {index + 1}: </span>
              {step.title}
            </h3>
            <p className={styles.text}>{step.description}</p>
          </Reveal>
        ))}
      </ol>

      {content.tools && (
        <Reveal className={styles.tools}>
          <h3 className={styles.toolsLabel}>{content.tools.label}</h3>
          <p className={styles.toolsNote}>{content.tools.note}</p>
          <ul className={styles.toolList}>
            {content.tools.items.map((tool) => (
              <li key={tool.name}>
                <Chip icon={<Image src={tool.icon} alt="" width={14} height={14} />}>
                  {tool.name}
                </Chip>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {content.cta && (
        <Reveal className={styles.cta}>
          <Button href={content.cta.href} arrow>
            {content.cta.label}
          </Button>
        </Reveal>
      )}
    </Section>
  );
}
