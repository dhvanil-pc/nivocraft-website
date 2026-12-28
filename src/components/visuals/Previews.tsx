import Image from 'next/image';
import { Check } from 'lucide-react';

import { SolutionPreview } from '@/components/sections/SolutionPreview';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/utils/cx';
import { type ChecklistRow, type FlowStep, type OfferingVisualContent } from '@/types/sections';

import styles from './Previews.module.css';
import { SitePreview } from './SitePreview';

/** A workflow as a short vertical chain: what starts it, then what runs. */
export function FlowPreview({ title, steps }: { title: string; steps: FlowStep[] }) {
  return (
    <div className={styles.card}>
      <p className={styles.cardTitle}>{title}</p>
      <ol className={styles.flow}>
        {steps.map((step) => (
          <li key={step.title} className={styles.flowStep}>
            <span className={styles.flowIcon}>
              <Icon name={step.icon} size={20} />
            </span>
            <span>
              <b>{step.title}</b>
              <span className={styles.detail}>{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ChecklistPreview({
  title,
  meta,
  rows,
}: {
  title: string;
  meta: string;
  rows: ChecklistRow[];
}) {
  return (
    <div className={styles.card}>
      <p className={styles.cardHead}>
        <b className={styles.cardTitle}>{title}</b>
        <span className={styles.detail}>{meta}</span>
      </p>
      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.label} className={styles.row}>
            <span>
              <b>{row.label}</b>
              <span className={styles.detail}>{row.detail}</span>
            </span>
            <span className={cx(styles.tag, styles[row.state])}>
              {row.state === 'done' && (
                <Check aria-hidden="true" width={14} height={14} strokeWidth={2.75} />
              )}
              {row.tag}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AdminPreview({
  title,
  nav,
  columns,
  rows,
}: Extract<OfferingVisualContent, { type: 'admin' }>) {
  return (
    <div className={cx(styles.card, styles.admin)}>
      <ul className={styles.adminNav} aria-hidden="true">
        {nav.map((item, index) => (
          <li key={item} className={index === 0 ? styles.adminCurrent : undefined}>
            {item}
          </li>
        ))}
      </ul>
      <div className={styles.adminBody}>
        <table className={styles.table}>
          <caption className={styles.cardTitle}>{title}</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([customer, request, status]) => (
              <tr key={customer}>
                <th scope="row">{customer}</th>
                <td>{request}</td>
                <td>
                  <span className={cx(styles.tag, status === 'New' ? styles.now : styles.later)}>
                    {status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** A tired page next to its clear replacement. */
function RedesignPreview({ before, after }: { before: string[]; after: string[] }) {
  return (
    <div
      className={styles.redesign}
      role="img"
      aria-label="Example: a cluttered old page beside a clear new one"
    >
      <div className={styles.old} aria-hidden="true">
        <span className={styles.redesignLabel}>Before</span>
        <b>{before[0]}</b>
        <i className={styles.oldLine} />
        <i className={styles.oldLine} />
        <i className={styles.oldBox} />
        <span className={styles.oldLink}>{before[1]}</span>
        <i className={styles.oldLine} />
        <i className={styles.oldLine} />
        <span>{before[2]}</span>
      </div>
      <div className={styles.new} aria-hidden="true">
        <span className={styles.redesignLabel}>After</span>
        <b>{after[0]}</b>
        <span className={styles.newButton}>{after[2]}</span>
        <i className={styles.newPhoto} />
        <span className={styles.newCaption}>{after[1]}</span>
        <span className={styles.newTiles}>
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

const INBOX = [
  {
    icon: '/icons/instagram.svg',
    name: 'Alex M.',
    text: 'Do you have anything Friday?',
    status: 'Booked, Fri 2:00 PM',
    state: 'done',
  },
  {
    icon: '/icons/web-form.svg',
    name: 'Sam K.',
    text: 'Quote for two units',
    status: 'Replied, waiting on photos',
    state: 'later',
  },
  {
    icon: '/icons/sms.svg',
    name: 'Jamie L.',
    text: 'Need to move my 9 AM',
    status: 'Moved to Thu 11:00 AM',
    state: 'done',
  },
  {
    icon: '/icons/integrations/whatsapp.svg',
    name: 'Robin P.',
    text: 'Can I talk to someone?',
    status: 'With your team',
    state: 'now',
  },
] as const;

/** Every channel in one list, each inquiry with an outcome. */
export function InboxPreview() {
  return (
    <div className={cx(styles.card, styles.inbox)}>
      <p className={styles.cardHead}>
        <b className={styles.cardTitle}>Last night’s inquiries</b>
        <span className={styles.detail}>Example</span>
      </p>
      <ul className={styles.rows}>
        {INBOX.map((item) => (
          <li key={item.name} className={styles.inboxRow}>
            <Image src={item.icon} alt="" width={28} height={28} />
            <span>
              <b>{item.name}</b>
              <span className={styles.detail}>{item.text}</span>
            </span>
            <span className={cx(styles.tag, styles[item.state])}>{item.status}</span>
          </li>
        ))}
      </ul>
      <p className={styles.inboxFoot}>All four had a reply within a minute. One needs you.</p>
    </div>
  );
}

/** The picture beside an offering, chosen by the content's `type`. */
export function OfferingVisual({ visual }: { visual: OfferingVisualContent }) {
  switch (visual.type) {
    case 'panel':
      return (
        <div className={styles.panelFrame}>
          <SolutionPreview panel={visual.panel} speaker="Customer" />
        </div>
      );
    case 'flow':
      return <FlowPreview title={visual.title} steps={visual.steps} />;
    case 'site':
      return <SitePreview site={visual.site} />;
    case 'redesign':
      return <RedesignPreview before={visual.before} after={visual.after} />;
    case 'admin':
      return <AdminPreview {...visual} />;
    case 'checklist':
      return <ChecklistPreview title={visual.title} meta={visual.meta} rows={visual.rows} />;
  }
}
