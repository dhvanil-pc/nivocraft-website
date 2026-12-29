import Image from 'next/image';
import Link from 'next/link';
import { type ReactNode } from 'react';

import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { type BreadcrumbItem, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo/json-ld';
import { cx } from '@/lib/utils/cx';
import { type FaqItem } from '@/types/content';

import { ArrowLink, BookCall } from './Button';
import styles from './blocks.module.css';

/* ------------------------------------------------------------------ */
/* Breadcrumbs                                                         */
/* ------------------------------------------------------------------ */

/** Visible trail plus matching BreadcrumbList data. `items` excludes Home. */
export function Crumbs({ items }: { items: BreadcrumbItem[] }) {
  const trail = [{ name: 'Home', path: ROUTES.home }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={styles.crumbs}>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <ol>
        {trail.map((item, index) => (
          <li key={item.path}>
            {index === trail.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Page intro (inner page hero)                                        */
/* ------------------------------------------------------------------ */

export interface PageIntroProps {
  crumbs?: BreadcrumbItem[];
  label: string;
  title: ReactNode;
  lede: ReactNode;
  /** Defaults to the discovery call button. Pass null for none. */
  actions?: ReactNode;
  /** Right-hand column on wide screens. */
  aside?: ReactNode;
}

export function PageIntro({ crumbs, label, title, lede, actions, aside }: PageIntroProps) {
  return (
    <section
      className={cx(styles.intro, Boolean(aside) && styles.introSplit)}
      aria-labelledby="page-title"
    >
      <div className={cx('wrap', styles.introGrid)}>
        <div className={styles.introMain}>
          {crumbs && <Crumbs items={crumbs} />}
          <p className="label">{label}</p>
          <h1 id="page-title" className={styles.introTitle}>
            {title}
          </h1>
          <div className="lede">{lede}</div>
          {actions === undefined ? (
            <BookCall className={styles.introActions} />
          ) : (
            actions && <div className={styles.introActions}>{actions}</div>
          )}
        </div>
        {aside && <div className={styles.introAside}>{aside}</div>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section and heading                                                 */
/* ------------------------------------------------------------------ */

export interface SectionProps {
  id?: string;
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'plain' | 'alt' | 'white' | 'dark';
  /** Heading on the left, content on the right (wide screens). */
  split?: boolean;
  children?: ReactNode;
  /** Extra content under the heading, such as a link. */
  headExtra?: ReactNode;
}

export function Section({
  id,
  label,
  title,
  intro,
  tone = 'plain',
  split,
  children,
  headExtra,
}: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx(
        'band',
        tone === 'alt' && 'band-alt',
        tone === 'white' && 'band-white',
        tone === 'dark' && 'band-dark',
      )}
    >
      <div className={cx('wrap', split && styles.split)}>
        <header className={cx(styles.head, split && styles.headSticky)}>
          {label && <p className="label">{label}</p>}
          <h2 id={headingId}>{title}</h2>
          {intro && <div className={cx('lede', styles.headIntro)}>{intro}</div>}
          {headExtra}
        </header>
        {children && <div className={cx(styles.body, split && styles.bodySplit)}>{children}</div>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Numbered rows: the main way to list services and offerings          */
/* ------------------------------------------------------------------ */

export interface RowItem {
  id?: string;
  title: string;
  text: ReactNode;
  points?: string[];
  /** Small mono line, such as "Typical first project". */
  meta?: string;
  link?: { label: string; href: string };
}

export function NumberedRows({ items, compact }: { items: RowItem[]; compact?: boolean }) {
  return (
    <ol className={cx(styles.rows, compact && styles.rowsCompact)}>
      {items.map((item, index) => (
        <li key={item.title} id={item.id} className={styles.row}>
          <span className={styles.rowNumber} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className={styles.rowTitle}>{item.title}</h3>
          <div className={styles.rowBody}>
            <div className={styles.rowText}>{item.text}</div>
            {item.points && (
              <ul className={styles.ticks}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {item.meta && <p className={styles.rowMeta}>{item.meta}</p>}
            {item.link && <ArrowLink href={item.link.href}>{item.link.label}</ArrowLink>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Problem and fix pairs                                               */
/* ------------------------------------------------------------------ */

export function ProblemList({
  items,
}: {
  items: { problem: string; detail: string; fix: ReactNode }[];
}) {
  return (
    <dl className={styles.problems}>
      {items.map((item) => (
        <div key={item.problem} className={styles.problem}>
          <dt>
            <span className={styles.problemTitle}>{item.problem}</span>
            <span className={styles.problemDetail}>{item.detail}</span>
          </dt>
          <dd>
            <span className={cx('label', styles.problemLabel)}>What we do</span>
            {item.fix}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Steps                                                               */
/* ------------------------------------------------------------------ */

export function Steps({ steps }: { steps: { title: string; text: string; meta?: string }[] }) {
  return (
    <ol className={styles.steps}>
      {steps.map((step, index) => (
        <li key={step.title} className={styles.step}>
          <p className={styles.stepNumber}>
            <span className="label">Step {index + 1}</span>
            {step.meta && <span className={styles.stepMeta}>{step.meta}</span>}
          </p>
          <h3>{step.title}</h3>
          <p className={styles.stepText}>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

/** Visible questions plus FAQPage data built from the same list. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className={styles.faq}>
      <JsonLd data={faqJsonLd(items)} />
      {items.map((item) => (
        <details key={item.question} className={styles.faqItem}>
          <summary>
            <span>{item.question}</span>
            <span className={styles.faqMark} aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

export function CtaBand({
  title,
  text,
  secondary,
}: {
  title: string;
  text: string;
  secondary?: ReactNode;
}) {
  return (
    <section className="band band-dark" aria-labelledby="cta-title">
      <div className={cx('wrap', styles.cta)}>
        <div>
          <h2 id="cta-title" className={styles.ctaTitle}>
            {title}
          </h2>
          <p className="lede">{text}</p>
        </div>
        <div className={styles.ctaActions}>
          <BookCall variant="light" />
          {secondary}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Comparison table                                                    */
/* ------------------------------------------------------------------ */

export interface CompareTableProps {
  caption: string;
  columns: { label: string; href?: string }[];
  rows: { label: string; cells: string[] }[];
}

export function CompareTable({ caption, columns, rows }: CompareTableProps) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.table}>
        <caption className="visually-hidden-site">{caption}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((column) => (
              <th key={column.label} scope="col">
                {column.href ? <Link href={column.href}>{column.label}</Link> : column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.tableHint}>Swipe sideways to see every column.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fit / not a fit                                                     */
/* ------------------------------------------------------------------ */

export function FitList({ fit, notFit }: { fit: string[]; notFit: string[] }) {
  return (
    <div className={styles.fit}>
      <div>
        <h3>A good fit if</h3>
        <ul className={styles.ticks}>
          {fit.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Probably not a fit if</h3>
        <ul className={styles.dashes}>
          {notFit.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Example workflow: a labelled sequence, not a fake dashboard         */
/* ------------------------------------------------------------------ */

export interface WorkflowStep {
  time: string;
  title: string;
  detail: string;
}

export function WorkflowExample({
  title,
  steps,
  note,
}: {
  title: string;
  steps: WorkflowStep[];
  note: string;
}) {
  return (
    <figure className={styles.flow}>
      <div className={styles.flowHead}>
        <span className="label">Example workflow</span>
        <span className={styles.flowTitle}>{title}</span>
      </div>
      <ol className={styles.flowSteps}>
        {steps.map((step) => (
          <li key={step.title}>
            <span className={styles.flowTime}>{step.time}</span>
            <span className={styles.flowStepTitle}>{step.title}</span>
            <span className={styles.flowDetail}>{step.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption className={styles.flowNote}>{note}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Sample document outline (AI Consulting deliverable)                 */
/* ------------------------------------------------------------------ */

export function DocumentOutline({
  title,
  sections,
  note,
}: {
  title: string;
  sections: { heading: string; text: string }[];
  note: string;
}) {
  return (
    <figure className={styles.doc}>
      <div className={styles.docPage}>
        <p className="label">Sample outline</p>
        <p className={styles.docTitle}>{title}</p>
        <ol className={styles.docList}>
          {sections.map((section) => (
            <li key={section.heading}>
              <span className={styles.docHeading}>{section.heading}</span>
              <span className={styles.docText}>{section.text}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className={styles.flowNote}>{note}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Index of links (services, industries, case studies)                 */
/* ------------------------------------------------------------------ */

export interface IndexItem {
  title: string;
  href: string;
  text: string;
  meta?: string;
}

export function LinkIndex({ items }: { items: IndexItem[] }) {
  return (
    <ul className={styles.index}>
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={styles.indexLink}>
            <span className={styles.indexTitle}>{item.title}</span>
            <span className={styles.indexText}>{item.text}</span>
            {item.meta && <span className={cx('label', styles.indexMeta)}>{item.meta}</span>}
            <span className={styles.indexArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Facts: a definition list of checkable statements                    */
/* ------------------------------------------------------------------ */

export function Facts({ items }: { items: { term: string; value: string }[] }) {
  return (
    <dl className={styles.facts}>
      {items.map((item) => (
        <div key={item.term}>
          <dt className="label">{item.term}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Founder note                                                        */
/* ------------------------------------------------------------------ */

export interface FounderNoteProps {
  photo: { src: string; alt: string; width: number; height: number };
  name: string;
  role: string;
  paragraphs: string[];
  link?: { label: string; href: string };
}

export function FounderNote({ photo, name, role, paragraphs, link }: FounderNoteProps) {
  return (
    <div className={styles.founder}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 48rem) 240px, 160px"
        className={styles.founderPhoto}
      />
      <div className={styles.founderText}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className={styles.founderSign}>
          <span className={styles.founderName}>{name}</span>
          <span className="muted">{role}</span>
        </p>
        {link && <ArrowLink href={link.href}>{link.label}</ArrowLink>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Simple list with ticks, and a plain tool list                       */
/* ------------------------------------------------------------------ */

export function TickList({ items, columns }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={cx(styles.ticks, columns && styles.ticksColumns)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ToolGroups({
  groups,
  note,
}: {
  groups: { title: string; tools: string[] }[];
  note: string;
}) {
  return (
    <div>
      <dl className={styles.tools}>
        {groups.map((group) => (
          <div key={group.title}>
            <dt className="label">{group.title}</dt>
            <dd>{group.tools.join(' · ')}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.toolsNote}>{note}</p>
    </div>
  );
}
