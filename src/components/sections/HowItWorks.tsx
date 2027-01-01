import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HowItWorksContent } from '@/types/sections';

import styles from './HowItWorks.module.css';
import { StepList } from './StepList';

export interface HowItWorksProps {
  content: HowItWorksContent;
}

/** Four steps from the strategy call to live automation, as one connected timeline. */
export function HowItWorks({ content }: HowItWorksProps) {
  const lastIndex = content.steps.length - 1;

  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="how-it-works-title">
      <div className={styles.container}>
        <Reveal>
          <SectionHeading
            id="how-it-works-title"
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
          />
        </Reveal>

        <StepList className={styles.steps}>
          {content.steps.map((step, index) => {
            return (
              <Reveal as="li" key={step.title} delay={staggerDelay(index)} className={styles.step}>
                <div
                  className={index === lastIndex ? `${styles.card} ${styles.final}` : styles.card}
                >
                  <span className={styles.marker} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.stepLabel} aria-hidden="true">
                    Step
                  </span>
                  <h3 className={styles.title}>
                    <span className="visually-hidden">Step {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className={styles.text}>{step.description}</p>
                </div>
                {index < lastIndex && (
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowRight width={16} height={16} strokeWidth={2} />
                  </span>
                )}
              </Reveal>
            );
          })}
        </StepList>

        {content.tools && (
          <Reveal className={styles.tools}>
            <h3 className={styles.toolsLabel}>{content.tools.label}</h3>
            <p className={styles.toolsNote}>{content.tools.note}</p>
            <ul className={styles.toolList}>
              {content.tools.items.map((tool) => (
                <li key={tool.name} className={styles.tool}>
                  <Image src={tool.icon} alt="" width={24} height={24} />
                  {tool.name}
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
      </div>
    </section>
  );
}
