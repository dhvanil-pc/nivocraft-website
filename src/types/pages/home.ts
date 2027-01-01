import { type Crop } from '@/components/patterns/Screenshot';
import { type CtaContent, type ImageAsset, type LinkItem, type SeoMeta } from '@/types/content';
import { type FaqContent, type FinalCtaContent } from '@/types/sections';

export interface HomeHeroContent {
  headline: string;
  description: string;
  primaryCta: CtaContent;
  secondaryLink: LinkItem;
  monoLine: string;
  /** A made-up business drawn in HTML. The hero never shows a client. */
  websiteExample: {
    label: string;
    domain: string;
    brand: string;
    title: string;
    buttons: string[];
    tiles: string[];
  };
  chat: {
    title: string;
    messages: { from: 'customer' | 'business' | 'status'; text: string }[];
  };
}

export interface HomeCredibilityContent {
  facts: { label: string; value: string }[];
  note: { title: string; text: string };
}

export type DayArtifact =
  | { kind: 'log'; title: string; rows: string[] }
  | { kind: 'website'; title: string; buttons: string[] }
  | { kind: 'message'; title: string; text: string }
  | { kind: 'chat'; title: string; messages: string[] };

export interface HomeDayContent {
  headline: string;
  description: string;
  todayLabel: string;
  withLabel: string;
  moments: {
    time: string;
    label: string;
    tag: string;
    title: string;
    today: string;
    solution: string;
    benefit: string;
    artifact: DayArtifact;
  }[];
}

/** The numbered heading of a service chapter. */
export interface HomeChapter {
  chapter: string;
  title: string;
  summary: string;
  link: LinkItem;
}

export interface HomeAutomationContent extends HomeChapter {
  /** Column names: problem, today, automated, benefit. */
  columns: [string, string, string, string];
  rows: { problem: string; manual: string; automated: string; benefit: string }[];
  blueprint: {
    headline: string;
    description: string;
    label: string;
    nodes: { label: string; detail: string }[];
    footnote: string;
  };
}

export interface HomeWebsiteContent extends HomeChapter {
  caseStudyLabel: string;
  tabsLabel: string;
  enlargeLabel: string;
  buildHeading: string;
  build: { title: string; text: string }[];
  howHeading: string;
  how: { title: string; text: string }[];
  /** Client screenshots. Shown only inside the section labelled as the case study. */
  tabs: {
    id: string;
    label: string;
    caption: string;
    shot: ImageAsset & { crop: Crop; phoneCrop?: Crop; mobile?: ImageAsset };
  }[];
  projectLink: LinkItem;
}

export interface HomeConsultingContent extends HomeChapter {
  sample: {
    label: string;
    title: string;
    rows: { area: string; verdict: string; note: string }[];
  };
  receiveHeading: string;
  receive: string[];
}

export interface HomeMedSpaContent {
  headline: string;
  description: string;
  capabilities: { title: string; description: string }[];
  inbox: {
    title: string;
    rows: { time: string; channel: string; message: string; status: string }[];
  };
  link: LinkItem;
}

export interface HomeProcessContent {
  headline: string;
  description: string;
  receiveLabel: string;
  steps: { title: string; description: string; receive: string }[];
}

export interface HomeWhyContent {
  headline: string;
  items: { title: string; description: string }[];
}

export interface HomeFounderContent {
  name: string;
  role: string;
  paragraphs: string[];
  link: LinkItem;
  photo: ImageAsset;
}

export interface HomePageContent {
  seo: SeoMeta;
  hero: HomeHeroContent;
  credibility: HomeCredibilityContent;
  day: HomeDayContent;
  automation: HomeAutomationContent;
  website: HomeWebsiteContent;
  consulting: HomeConsultingContent;
  medSpa: HomeMedSpaContent;
  process: HomeProcessContent;
  why: HomeWhyContent;
  founder: HomeFounderContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
}
