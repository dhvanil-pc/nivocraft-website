/** Content shapes for the All Services, AI Consulting and About pages. */
import { type ServiceSlug } from '@/config/routes';
import { type CtaContent, type LinkItem, type SeoMeta } from '@/types/content';
import { type FaqContent, type FinalCtaContent, type HeadlineSegment } from '@/types/sections';

export interface PageIntroContent {
  headline: HeadlineSegment[];
  description: string;
}

interface LedgerPage {
  seo: SeoMeta;
  hero: PageIntroContent;
  finalCta: FinalCtaContent;
}

export interface ServiceRow {
  slug: ServiceSlug;
  title: string;
  description: string;
  startIf: string;
  receive: string;
  yourTime: string;
  afterwards: string;
}

export interface ServicesIndexContent extends LedgerPage {
  catalog: { label: string; chooseHeadline: string; rows: ServiceRow[]; combine: string };
  faq: FaqContent;
}

/** A sample deliverable. The business in it is made up and the label must say so. */
export interface SampleReviewContent {
  label: string;
  title: string;
  business: string;
  /** `more` sections sit behind "See the full sample". */
  sections: { heading: string; items: string[]; more?: boolean }[];
  moreLabel: string;
}

export interface Engagement {
  /** Anchor id that the menus link to. */
  id: string;
  title: string;
  /** Marks the suggested start, in words. */
  note?: string;
  chooseWhen: string;
  receive: string;
  scope: string;
}

export interface FitColumn {
  title: string;
  items: string[];
}

export interface ConsultingContent extends LedgerPage {
  service: { name: string; type: string };
  hero: PageIntroContent & { primaryCta: CtaContent; secondaryCta: LinkItem };
  sample: SampleReviewContent;
  engagements: { headline: string; description: string; items: Engagement[] };
  process: {
    headline: string;
    label: string;
    steps: { label: string; title: string; detail: string }[];
  };
  fit: { headline: string; fit: FitColumn; notFit: FitColumn };
  build: { lead: string; links: [LinkItem, LinkItem] };
  faq: FaqContent;
}

export interface AboutLedgerContent extends LedgerPage {
  /** First-person note from the founder, under its own heading. */
  letterHeadline: string;
  letter: string[];
  story: { headline: string; paragraphs: string[]; link?: LinkItem };
  facts: { term: string; value: string }[];
  principles: { headline: string; items: { title: string; description: string }[] };
}
