import { Check } from 'lucide-react';
import { type CSSProperties } from 'react';

import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/utils/cx';
import { type SitePreviewContent } from '@/types/sections';

import { HouseScene } from './HouseScene';
import styles from './HeroVisuals.module.css';
import { SitePreview } from './SitePreview';

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

const HOME_SITE: SitePreviewContent = {
  domain: 'yourbusiness.example',
  brand: 'Your Business',
  nav: ['Services', 'About', 'Contact'],
  title: 'Clear answers before you call',
  text: 'See our services, service areas and recent work.',
  button: 'Request a quote',
  art: 'house',
  form: {
    title: 'Request a quote',
    fields: ['Your name', 'What do you need?', 'Phone'],
    button: 'Send request',
  },
};

const HOME_ROUTINE = [
  { icon: 'BellRing', text: 'Appointment reminders sent', time: '8:00 AM' },
  { icon: 'Contact', text: 'CRM record updated', time: '11:20 AM' },
  { icon: 'ClipboardList', text: 'Weekly report to owner', time: 'Fri 5 PM' },
];

/** Home page: the two main services as two separate examples, a website and an automation. */
export function HomeHeroVisual() {
  return (
    <div className={styles.home}>
      <div className={styles.homeItem}>
        <p className={styles.serviceTag}>
          <Icon name="AppWindow" size={16} />
          Website
        </p>
        <SitePreview site={HOME_SITE} />
      </div>
      <div className={cx(styles.homeItem, styles.homeAuto, 'enter-rise')} style={delay(420)}>
        <p className={styles.serviceTag}>
          <Icon name="Workflow" size={16} />
          AI automation
        </p>
        <div className={styles.trail}>
          <p className={styles.trailHead}>
            <b>Routine work, handled</b>
            <span>Example</span>
          </p>
          <ol className={styles.trailList}>
            {HOME_ROUTINE.map((step) => (
              <li key={step.text}>
                <Icon name={step.icon} size={18} />
                <span>{step.text}</span>
                <span className={styles.time}>{step.time}</span>
              </li>
            ))}
          </ol>
        </div>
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

/** HVAC page: a warm house at night and the request it sends. */
export function HvacHeroVisual() {
  return (
    <div className={styles.hvac}>
      <div className={styles.scene}>
        <HouseScene label="Illustration of a two-story house at night. One upstairs window glows orange, with an AC unit and a service van outside." />
      </div>
      <div className={cx(styles.request, 'enter-rise')} style={delay(420)}>
        <p className={styles.trailHead}>
          <b>New service request</b>
          <span>Example</span>
        </p>
        <p className={styles.quote}>“AC is running but it’s 84 upstairs.”</p>
        <dl className={styles.facts}>
          <div>
            <dt>System</dt>
            <dd>Central AC, about 12 years old</dd>
          </div>
          <div>
            <dt>Window held</dt>
            <dd>Tomorrow, 8 to 10 AM</dd>
          </div>
        </dl>
        <p className={styles.sent}>
          <Check aria-hidden="true" width={16} height={16} strokeWidth={2.75} />
          Sent to dispatch at 8:00 PM
        </p>
      </div>
    </div>
  );
}
