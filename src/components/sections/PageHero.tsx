import { Check } from 'lucide-react';
import { type CSSProperties, type ReactNode } from 'react';

import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Headline } from '@/components/ui/Headline';
import { type BreadcrumbItem } from '@/lib/seo/json-ld';
import { cx } from '@/lib/utils/cx';
import { type PageHeroContent } from '@/types/sections';

import styles from './PageHero.module.css';

export interface PageHeroProps {
  content: PageHeroContent;
  breadcrumbs?: BreadcrumbItem[];
  /** Background: mint (default), ice for HVAC, or navy. */
  tone?: 'mint' | 'ice' | 'navy';
  /** Large heading for the home page and main landing pages. */
  size?: 'default' | 'large';
  /** Picture beside the copy. Without one the copy uses a wide single column. */
  visual?: ReactNode;
  /** Extra line under the buttons, such as a project label. */
  children?: ReactNode;
}

const enter = (delay: number) => ({ '--enter-delay': `${delay}ms` }) as CSSProperties;

/** Page opening: trail, h1, lead, actions and an optional picture. */
export function PageHero({
  content,
  breadcrumbs,
  tone = 'mint',
  size = 'default',
  visual,
  children,
}: PageHeroProps) {
  const { headline, description, primaryCta, secondaryCta, assurances } = content;
  const dark = tone === 'navy';

  return (
    <section
      className={cx(styles.hero, styles[tone], visual ? styles.withVisual : styles.compact)}
      aria-labelledby="page-title"
    >
      <div className={styles.container}>
        <div className={styles.copy}>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone={dark ? 'dark' : 'light'} />}
          <h1
            id="page-title"
            className={cx(styles.title, size === 'large' && styles.titleLarge, 'enter-rise')}
          >
            <Headline segments={headline} accentClassName={styles.accent} />
          </h1>
          <p className={cx(styles.lead, 'enter-rise')} style={enter(90)}>
            {description}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className={cx(styles.ctas, 'enter-rise')} style={enter(180)}>
              {primaryCta && (
                <Button href={primaryCta.href} tone={dark ? 'dark' : 'light'} arrow>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button href={secondaryCta.href} variant="outline" tone={dark ? 'dark' : 'light'}>
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
          {assurances && (
            <ul className={cx(styles.assurances, 'enter-rise')} style={enter(250)}>
              {assurances.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" width={16} height={16} strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {children}
        </div>
        {visual && (
          <div className={cx(styles.visual, 'enter-fade')} style={enter(120)}>
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}
