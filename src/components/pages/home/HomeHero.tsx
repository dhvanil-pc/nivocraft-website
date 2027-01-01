import { ChatThread } from '@/components/patterns/ChatThread';
import { Window } from '@/components/patterns/Window';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeHeroContent } from '@/types/pages/home';

import styles from './HomeHero.module.css';

const FROM = { customer: 'in', business: 'out', status: 'note' } as const;

/** The offer beside an HTML-built example. No client is named or shown here. */
export function HomeHero({ content }: { content: HomeHeroContent }) {
  const { websiteExample: site, chat } = content;
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <h1 id="home-title" className={styles.title}>
            {content.headline}
          </h1>
          <p className={`lead ${styles.lead}`}>{content.description}</p>
          <div className={styles.actions}>
            <Button href={content.primaryCta.href} size="large" arrow>
              {content.primaryCta.label}
            </Button>
            <TextLink href={content.secondaryLink.href}>{content.secondaryLink.label}</TextLink>
          </div>
          <p className={`mono ${styles.monoLine}`}>{content.monoLine}</p>
        </div>

        <div className={styles.visual} data-hero-example="">
          <Window variant="browser" title={site.domain} className={styles.browser}>
            <div className={styles.site}>
              <div className={styles.siteHead}>
                <span className={styles.brand}>{site.brand}</span>
                <span className={`mono ${styles.tag}`}>{site.label}</span>
              </div>
              <p className={styles.siteTitle}>{site.title}</p>
              {/* Pictures of buttons: nothing in the example can be clicked. */}
              <div className={styles.siteButtons}>
                {site.buttons.map((label) => (
                  <span key={label} className={styles.siteButton}>
                    {label}
                  </span>
                ))}
              </div>
              <ul className={styles.tiles}>
                {site.tiles.map((tile) => (
                  <li key={tile}>{tile}</li>
                ))}
              </ul>
            </div>
          </Window>
          <Window title={chat.title} className={styles.chat}>
            <ChatThread
              label={chat.title}
              messages={chat.messages.map((message) => ({
                from: FROM[message.from],
                text: message.text,
                success: message.from === 'status',
              }))}
            />
          </Window>
        </div>
      </div>
    </section>
  );
}
