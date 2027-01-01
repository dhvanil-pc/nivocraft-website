import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeHeroContent } from '@/types/pages/home';

import { DevicePair } from './DevicePair';
import base from './Home.module.css';
import styles from './HomeHero.module.css';

const HERO_SIZES = {
  desktop: '(min-width: 1200px) 540px, (min-width: 1024px) 46vw, (max-width: 639px) 70vw, 92vw',
  mobile: '(min-width: 1200px) 170px, (min-width: 1024px) 15vw, (max-width: 639px) 56vw, 32vw',
};

export function HomeHero({ content }: { content: HomeHeroContent }) {
  return (
    <section className={styles.section} aria-labelledby="home-title">
      <div className={base.container}>
        <div className={styles.grid}>
          <div>
            <h1 id="home-title" className={styles.title}>
              {content.headline}
            </h1>
            <p className={styles.lead}>{content.description}</p>
            <div className={styles.actions}>
              <Button href={content.primaryCta.href} arrow>
                {content.primaryCta.label}
              </Button>
              <TextLink href={content.secondaryLink.href}>{content.secondaryLink.label}</TextLink>
            </div>
            <ul className={styles.facts}>
              {content.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
          <DevicePair
            pair={content.visual}
            priority
            phoneLead
            sizes={HERO_SIZES}
            className={styles.visual}
          />
        </div>
      </div>
    </section>
  );
}
