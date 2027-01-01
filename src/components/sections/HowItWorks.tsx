import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HowItWorksContent } from '@/types/sections';

import styles from './HowItWorks.module.css';

export interface HowItWorksProps {
  content: HowItWorksContent;
}

/** The steps from the first call to launch, in order along one hairline. */
export function HowItWorks({ content }: HowItWorksProps) {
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

        <ol className={styles.steps}>
          {content.steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={staggerDelay(index)} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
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
