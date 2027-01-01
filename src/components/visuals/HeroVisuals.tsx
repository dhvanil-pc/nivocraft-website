import { type CSSProperties } from 'react';

import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/utils/cx';
import { type SitePreviewContent } from '@/types/sections';

import styles from './HeroVisuals.module.css';
import { SitePreview } from './SitePreview';

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

const HOME_SITE: SitePreviewContent = {
  domain: 'yourbusiness.example',
  brand: 'Your Business',
  nav: ['Services', 'About', 'Contact'],
  title: 'Get a quote without the phone tag',
  text: 'Tell us what you need. We’ll take it from there.',
  button: 'Request a quote',
  art: 'house',
  form: {
    title: 'Request a quote',
    fields: ['Your name', 'What do you need?', 'Phone'],
    button: 'Send request',
  },
};

/** Home page: a website brings in a request, and the automation behind it takes over. */
export function HomeHeroVisual() {
  return (
    <div className={styles.home}>
      <SitePreview site={HOME_SITE} />
      <div className={cx(styles.trail, 'enter-rise')} style={delay(420)}>
        <p className={styles.trailHead}>
          <b>After they press send</b>
          <span>Example</span>
        </p>
        <ol className={styles.trailList}>
          {[
            { icon: 'MessageCircle', text: 'Reply sent', time: '7:42 PM' },
            { icon: 'CalendarCheck', text: 'Visit booked, Thu 10:00 AM', time: '7:45 PM' },
            { icon: 'Contact', text: 'Saved to your CRM', time: '7:45 PM' },
          ].map((step) => (
            <li key={step.text}>
              <Icon name={step.icon} size={18} />
              <span>{step.text}</span>
              <span className={styles.time}>{step.time}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const WEBSITE_SITE: SitePreviewContent = {
  domain: 'harborview-landscaping.example',
  brand: 'Harborview',
  nav: ['Services', 'Projects', 'Areas', 'Contact'],
  title: 'Yards people slow down to look at',
  text: 'Design, planting and weekly care for homes across the bay.',
  button: 'Get a free estimate',
  art: 'garden',
  tiles: ['Design', 'Planting', 'Weekly care'],
};

/** Website page: one site on a desktop and a phone. */
export function WebsiteHeroVisual() {
  return (
    <div className={styles.website}>
      <SitePreview site={WEBSITE_SITE} />
      <SitePreview site={WEBSITE_SITE} device="phone" className={styles.phone} />
    </div>
  );
}
