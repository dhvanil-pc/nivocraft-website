import Image from 'next/image';
import { Check } from 'lucide-react';

import { HouseScene } from '@/components/visuals/HouseScene';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { ROUTES } from '@/config/routes';
import { cx } from '@/lib/utils/cx';
import { type IndustriesOverviewContent } from '@/types/sections';

import styles from './IndustryPanels.module.css';

export interface IndustryPanelsProps {
  content: IndustriesOverviewContent;
  /** Hides the heading visually when the page title already says it. */
  hideHeading?: boolean;
}

/** One large panel per industry, each with its own picture. */
export function IndustryPanels({ content, hideHeading }: IndustryPanelsProps) {
  return (
    <Section id="industries" intro={content} className={cx(hideHeading && styles.noHeading)}>
      <div className={styles.panels}>
        {content.panels.map((panel, index) => (
          <Reveal key={panel.slug} delay={index * 90} className={styles.panel}>
            <div className={styles.picture}>
              {panel.slug === 'med-spas' ? (
                <Image
                  src="/images/home/hero-front-desk-consultation.webp"
                  alt="A med spa receptionist greeting a patient"
                  fill
                  sizes="(min-width: 900px) 560px, 100vw"
                />
              ) : (
                <HouseScene label="Illustration of a house at dusk with an AC unit and a service van outside" />
              )}
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>{panel.title}</h3>
              <p className={styles.text}>{panel.description}</p>
              <ul className={styles.points}>
                {panel.points.map((point) => (
                  <li key={point}>
                    <Check aria-hidden="true" width={18} height={18} strokeWidth={2.25} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className={styles.action}>
                <Button href={ROUTES.industry(panel.slug)} variant="outline" size="sm" arrow>
                  {panel.linkLabel}
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
