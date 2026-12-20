import {
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  Layers,
  Rocket,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { staggerDelay } from '@/lib/utils/stagger';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type HomeContent } from '@/types/home';

import styles from './HowItWorks.module.css';
import { StepList } from './StepList';

const ICONS: Record<string, LucideIcon> = { CalendarCheck, ClipboardList, Layers, Rocket };

export interface HowItWorksProps {
  content: HomeContent['howItWorks'];
}

/** Four steps from the strategy call to live automation, as cards joined by arrows. */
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
            const Icon = ICONS[step.icon];
            return (
              <Reveal as="li" key={step.title} delay={staggerDelay(index)} className={styles.step}>
                <div
                  className={index === lastIndex ? `${styles.card} ${styles.final}` : styles.card}
                >
                  <div className={styles.head}>
                    <span className={styles.iconBox} aria-hidden="true">
                      {Icon && <Icon width={28} height={28} strokeWidth={1.7} />}
                    </span>
                    <span className={styles.count} aria-hidden="true">
                      <span className={styles.countLabel}>Step</span>
                      <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                    </span>
                  </div>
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

        <Reveal className={styles.cta}>
          <Button href={content.cta.href} arrow>
            {content.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
