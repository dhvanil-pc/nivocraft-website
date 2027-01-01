import { type ServiceSlug } from '@/config/routes';
import { type CtaContent, type ImageAsset, type LinkItem, type SeoMeta } from '@/types/content';
import { type FaqContent, type FinalCtaContent } from '@/types/sections';

/** The part of a screenshot to show, in the image's own pixels. */
export interface ScreenCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HomeScreenshot extends ImageAsset {
  caption: string;
  crop: ScreenCrop;
  /** A tighter detail below 640px, where the main crop would be too small to read. */
  phoneCrop?: ScreenCrop;
}

/** A real website shown as a browser window with the same site on a phone in front of it. */
export interface DevicePair {
  /** The address shown in the browser bar. */
  domain: string;
  desktop: ImageAsset;
  mobile: ImageAsset;
  caption: string;
}

export interface HomeHeroContent {
  headline: string;
  description: string;
  primaryCta: CtaContent;
  secondaryLink: LinkItem;
  facts: string[];
  visual: DevicePair;
}

/** One line in a problem's "what it looks like today" log. */
export interface ProblemLogEntry {
  time: string;
  text: string;
  /** The moment something was missed: shown quieter, with an open marker. */
  gap?: boolean;
}

export interface HomeProblemsContent {
  headline: string;
  description: string;
  /** Label over the log panel, e.g. "Example". */
  exampleLabel: string;
  items: { id: string; title: string; scenario: string; log: ProblemLogEntry[] }[];
}

export type ServiceVisual =
  | {
      kind: 'flow';
      steps: { icon: string; label: string }[];
      caption: string;
    }
  | ({ kind: 'devices' } & DevicePair)
  | {
      kind: 'document';
      label: string;
      title: string;
      rows: { area: string; verdict: string; note: string }[];
      caption: string;
    };

export interface HomeServicesContent {
  headline: string;
  description: string;
  solvesLabel: string;
  receiveLabel: string;
  items: {
    slug: ServiceSlug;
    name: string;
    summary: string;
    /** Problem ids from HomeProblemsContent this service addresses. */
    solves: string[];
    receive: string[];
    linkLabel: string;
    visual: ServiceVisual;
  }[];
}

export type DemoPreview =
  | { kind: 'chat'; messages: { from: string; text: string; automated?: boolean }[] }
  | { kind: 'slots'; day: string; slots: string[]; selected: string; taken: string[] }
  | { kind: 'handoff'; confirmation: string; note: string }
  | { kind: 'reminder'; when: string; text: string };

export interface HomeDemoContent {
  headline: string;
  description: string;
  disclosure: string;
  stepsLabel: string;
  /** Name shown at the top of the preview panel, e.g. the fictional clinic. */
  previewTitle: string;
  steps: {
    time: string;
    title: string;
    description: string;
    /** Which tool is doing the work at this step: shown as an icon row in the preview. */
    tool: { icon: string; label: string };
    preview: DemoPreview;
  }[];
  outcome: string;
}

export interface HomeProjectContent {
  label: string;
  headline: string;
  description: string;
  facts: { term: string; value: string }[];
  challengeLabel: string;
  challenge: string;
  builtLabel: string;
  built: string[];
  tabsLabel: string;
  tabs: { id: string; label: string; shot: HomeScreenshot }[];
  enlargeLabel: string;
  link: LinkItem;
}

export interface HomeMedSpaContent {
  headline: string;
  description: string;
  photo: ImageAsset;
  scenario: { label: string; time: string; text: string; outcome: string };
  capabilities: { title: string; description: string }[];
  websiteLine: string;
  link: LinkItem;
}

export interface HomeWhyContent {
  headline: string;
  description: string;
  items: { icon: string; title: string; description: string }[];
  /** A short checklist of what the client keeps at handover, shown as a document. */
  handover: { title: string; items: string[]; note: string };
}

export interface HomeProcessContent {
  headline: string;
  description: string;
  receiveLabel: string;
  steps: { title: string; description: string; receive: string }[];
}

export interface HomeFounderContent {
  headline: string;
  name: string;
  role: string;
  /** First-person introduction, one string per paragraph. */
  paragraphs: string[];
  /** Short facts shown under the name. */
  facts: { term: string; value: string }[];
  link: LinkItem;
  email: string;
  emailLabel: string;
  photo: ImageAsset;
}

export interface HomePageContent {
  seo: SeoMeta;
  hero: HomeHeroContent;
  problems: HomeProblemsContent;
  services: HomeServicesContent;
  demo: HomeDemoContent;
  project: HomeProjectContent;
  medSpa: HomeMedSpaContent;
  why: HomeWhyContent;
  process: HomeProcessContent;
  founder: HomeFounderContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
}
