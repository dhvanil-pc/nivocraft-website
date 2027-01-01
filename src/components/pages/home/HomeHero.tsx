import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeHeroContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './HomeHero.module.css';
import { Screen } from './Screen';

export function HomeHero({ content }: { content: HomeHeroContent }) {
  return (
    <section className={styles.section} aria-labelledby="home-title">
      <div className={base.container}>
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
          <li className={styles.email}>
            <a href={`mailto:${content.email}`}>{content.email}</a>
          </li>
        </ul>
        <figure className={styles.figure}>
          <Screen
            shot={content.screenshot}
            width="(min-width: 1200px) 1120px, 92vw"
            cropOnPhonesOnly
            lcp
            // The source is 1440px wide; this keeps phones from asking for more than they can use.
            phoneSizes="530px"
          />
          <figcaption className={styles.caption}>{content.screenshot.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
