import Image from 'next/image';
import Link from 'next/link';
import { type ReactNode } from 'react';

import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { type BreadcrumbItem, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo/json-ld';
import { cx } from '@/lib/utils/cx';
import { type FaqItem } from '@/types/content';

import { CornerRibbon, HERO_TOKENS, HeroRibbon, PortraitRibbon } from './art';
import { BookCall, TextLink } from './Button';
import styles from './blocks.module.css';
import { type Tone, VISUALS } from './visuals';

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
  title: ReactNode;
  lede: ReactNode;
  tone?: Tone;
  /** Defaults to the discovery call button. Pass null for none. */
  actions?: ReactNode;
  /** Right-hand column on wide screens. Without one, a cropped ribbon fills the corner. */
  aside?: ReactNode;
}

export function PageIntro({ crumbs, title, lede, tone = 'ink', actions, aside }: PageIntroProps) {
  return (
    <section
      className={cx(`tone-${tone}`, styles.intro, Boolean(aside) && styles.introSplit)}
      aria-labelledby="page-title"
    >
      {!aside && <CornerRibbon className={styles.introRibbon} />}
      <div className={cx('wrap', styles.introGrid)}>
        <div className={styles.introMain}>
          {crumbs && <Crumbs items={crumbs} />}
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
/* Home hero: headline, then one inquiry carried along the ribbon      */
/* ------------------------------------------------------------------ */

export function HomeHero({
  title,
  lede,
  actions,
  workflow,
}: {
  title: string;
  lede: ReactNode;
  actions: ReactNode;
  workflow: { title: string; steps: WorkflowStep[]; note: string };
}) {
  return (
    <section className={cx('tone-ink', styles.hero)} aria-labelledby="page-title">
      <div className={cx('wrap', styles.heroHead)}>
        <h1 id="page-title">{title}</h1>
        <div className={styles.heroSide}>
          <div className="lede">{lede}</div>
          {actions}
        </div>
      </div>
      <figure className={styles.heroFlow}>
        <HeroRibbon className={styles.heroRibbon} />
        <ol className={styles.heroSteps}>
          {workflow.steps.map((step, index) => {
            const { Icon, fill } = HERO_TOKENS[index % HERO_TOKENS.length]!;
            return (
              <li key={step.title}>
                <span className={styles.heroToken} style={{ background: fill }} aria-hidden="true">
                  <Icon size={22} strokeWidth={2.25} />
                </span>
                <span className={styles.heroTime}>{step.time}</span>
                <span className={styles.heroStepTitle}>{step.title}</span>
                <span className={styles.heroDetail}>{step.detail}</span>
              </li>
            );
          })}
        </ol>
        <figcaption className={cx('wrap', styles.heroNote)}>
          Example: {workflow.title.charAt(0).toLowerCase() + workflow.title.slice(1)}.{' '}
          {workflow.note}
        </figcaption>
      </figure>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section and heading                                                 */
/* ------------------------------------------------------------------ */

export interface SectionProps {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  /** Heading on the left, content on the right (wide screens). */
  split?: boolean;
  children?: ReactNode;
  /** Extra content under the heading, such as a link. */
  headExtra?: ReactNode;
}

export function Section({
  id,
  title,
  intro,
  tone = 'white',
  split,
  children,
  headExtra,
}: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={cx('band', `tone-${tone}`)}>
      <div className={cx('wrap', split && styles.split)}>
        <header className={cx(styles.head, split && styles.headSticky)}>
          <h2 id={headingId}>{title}</h2>
          {intro && <div className="lede">{intro}</div>}
          {headExtra}
        </header>
        {children && <div className={styles.body}>{children}</div>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Service panels: one color world per service, stacking on scroll     */
/* ------------------------------------------------------------------ */

export interface ServicePanelItem {
  title: string;
  text: string;
  points?: string[];
  link: { label: string; href: string };
}

export function ServicePanels({ items }: { items: ServicePanelItem[] }) {
  return (
    <ul className={styles.panels}>
      {items.map((item) => {
        const { tone, Art } = VISUALS[item.link.href]!;
        return (
          <li key={item.title} className={cx(`tone-${tone}`, styles.panel)}>
            <div className={styles.panelText}>
              <h3 className={styles.panelTitle}>{item.title}</h3>
              <p>{item.text}</p>
              {item.points && <TickList items={item.points} columns />}
              <TextLink href={item.link.href}>{item.link.label}</TextLink>
            </div>
            <Art className={styles.panelArt} />
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Offerings: large rows with room to read                             */
/* ------------------------------------------------------------------ */

export interface OfferItem {
  id?: string;
  title: string;
  text: ReactNode;
  /** Short facts, separated by a middle dot, shown as chips. */
  meta?: string;
  link?: { label: string; href: string };
}

export function OfferRows({ items, compact }: { items: OfferItem[]; compact?: boolean }) {
  return (
    <ul className={cx(styles.offers, compact && styles.offersCompact)}>
      {items.map((item) => (
        <li key={item.title} id={item.id} className={styles.offer}>
          <h3 className={styles.offerTitle}>{item.title}</h3>
          <div className={styles.offerBody}>
            <div>{item.text}</div>
            <OfferFoot item={item} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Four or fewer choices a visitor picks between, as solid tiles of uneven width. */
export function OfferTiles({ items, tones }: { items: OfferItem[]; tones: Tone[] }) {
  return (
    <ul className={styles.tiles}>
      {items.map((item, index) => (
        <li
          key={item.title}
          id={item.id}
          className={cx(`tone-${tones[index % tones.length]}`, styles.tile)}
        >
          <h3 className={styles.tileTitle}>{item.title}</h3>
          <div className={styles.offerBody}>
            <div>{item.text}</div>
            <OfferFoot item={item} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function OfferFoot({ item }: { item: OfferItem }) {
  return (
    <>
      {item.meta && (
        <ul className={styles.chips}>
          {item.meta.split(' · ').map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      )}
      {item.link && <TextLink href={item.link.href}>{item.link.label}</TextLink>}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Problem and fix pairs                                               */
/* ------------------------------------------------------------------ */

export interface ProblemItem {
  problem: string;
  detail: string;
  fix: ReactNode;
}

export function ProblemList({ items }: { items: ProblemItem[] }) {
  return (
    <dl className={styles.problems}>
      {items.map((item) => (
        <div key={item.problem} className={styles.problem}>
          <dt>
            <span className={styles.problemTitle}>{item.problem}</span>
            <span className={styles.problemDetail}>{item.detail}</span>
          </dt>
          <dd>{item.fix}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The same pairs as a message thread: the owner's problem on the left, our answer on the right. */
export function ProblemThread({ items }: { items: ProblemItem[] }) {
  return (
    <dl className={styles.thread}>
      {items.map((item) => (
        <div key={item.problem} className={styles.exchange}>
          <dt className={styles.bubbleIn}>
            <span className={styles.problemTitle}>{item.problem}</span>
            <span className={styles.problemDetail}>{item.detail}</span>
          </dt>
          <dd className={styles.bubbleOut}>{item.fix}</dd>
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
      {steps.map((step) => (
        <li key={step.title} className={styles.step}>
          <h3>{step.title}</h3>
          {step.meta && <p className={styles.stepMeta}>{step.meta}</p>}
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
  tone = 'sun',
}: {
  title: string;
  text: string;
  /** Pages that open in yellow close in another color. */
  tone?: Tone;
}) {
  return (
    <section className={cx(`tone-${tone}`, styles.cta)} aria-labelledby="cta-title">
      <CornerRibbon className={styles.ctaRibbon} />
      <div className={cx('wrap', styles.ctaInner)}>
        <h2 id="cta-title">{title}</h2>
        <p className="lede">{text}</p>
        <BookCall />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Comparison table                                                    */
/* ------------------------------------------------------------------ */

export interface CompareTableProps {
  caption: string;
  /** A column without a link (the page you are on) names its tone itself. */
  columns: { label: string; href?: string; tone?: Tone }[];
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
              <th
                key={column.label}
                scope="col"
                className={`tone-${column.tone ?? VISUALS[column.href ?? '']?.tone ?? 'white'}`}
              >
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
    <figure className={cx('tone-ink', styles.flow)}>
      <p className={styles.flowTitle}>
        <span className={styles.flowKind}>Example workflow</span> {title}
      </p>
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
    <figure className={cx('tone-white', styles.doc)}>
      <div className={styles.docPage}>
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
/* Link tiles: services and industries, each in its own color          */
/* ------------------------------------------------------------------ */

export interface LinkTileItem {
  title: string;
  href: string;
  text: string;
  meta?: string;
}

export function LinkTiles({ items }: { items: LinkTileItem[] }) {
  return (
    <ul className={cx(styles.linkTiles, items.length === 3 && styles.linkTilesThree)}>
      {items.map((item) => {
        const { tone, Art } = VISUALS[item.href]!;
        return (
          <li key={item.href} className={cx(`tone-${tone}`, styles.linkTile)}>
            <Art className={styles.linkTileArt} />
            <div className={styles.linkTileText}>
              <h3 className={styles.tileTitle}>
                <Link href={item.href} className={styles.cover}>
                  {item.title}
                </Link>
              </h3>
              <p>{item.text}</p>
              {item.meta && <p className={styles.linkTileMeta}>{item.meta}</p>}
            </div>
          </li>
        );
      })}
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
          <dt>{item.term}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Founder note                                                        */
/* ------------------------------------------------------------------ */

interface PortraitPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FounderNoteProps {
  /** Left out where the page has already shown the portrait. */
  photo?: PortraitPhoto;
  name: string;
  role: string;
  paragraphs: string[];
  link?: { label: string; href: string };
}

/** The founder's portrait in front of the ribbon. */
export function Portrait({ photo, priority }: { photo: PortraitPhoto; priority?: boolean }) {
  return (
    <div className={styles.portrait}>
      <PortraitRibbon className={styles.portraitRibbon} />
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 64rem) 420px, 320px"
        className={styles.founderPhoto}
        priority={priority}
      />
    </div>
  );
}

export function FounderNote({ photo, name, role, paragraphs, link }: FounderNoteProps) {
  return (
    <div className={cx(photo && styles.founder)}>
      {photo && <Portrait photo={photo} />}
      <div className={styles.founderText}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className={styles.founderSign}>
          <span className={styles.founderName}>{name}</span>
          <span>{role}</span>
        </p>
        {link && <TextLink href={link.href}>{link.label}</TextLink>}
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
            <dt>{group.title}</dt>
            <dd>{group.tools.join(' · ')}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.toolsNote}>{note}</p>
    </div>
  );
}
