import { type ImageAsset, type LinkItem, type SeoMeta } from '@/types/content';
import {
  type FaqContent,
  type FinalCtaContent,
  type FlowStep,
  type OfferingVisualContent,
  type PageHeroContent,
} from '@/types/sections';

/** One offering on a service page. Its id is the anchor the menus link to. */
export interface LedgerOffering {
  id: string;
  headline: string;
  description: string;
  example: string;
  includes: string[];
}

/** An offering that may carry the one example panel of its group. */
export interface ExplorerOffering extends LedgerOffering {
  visual?: OfferingVisualContent;
}

export interface OfferingGroup<Item extends LedgerOffering = LedgerOffering> {
  /** Anchor of the group itself. Must not clash with an offering id. */
  id: string;
  name: string;
  intro: string;
  items: Item[];
}

interface ServicePage {
  seo: SeoMeta;
  /** Name and type used in the page's Service structured data. */
  service: { name: string; type: string };
  hero: PageHeroContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
}

export interface AutomationLogContent {
  title: string;
  /** Marks the log as made up. */
  disclosure: string;
  entries: { time: string; channel: string; asked: string; outcome: string }[];
}

export interface HumanLineContent {
  headline: string;
  columns: { title: string; items: string[] }[];
  note: string;
}

/** A rectangle of a screenshot, in the image's own pixels. */
export interface Region {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ProofContent {
  label: string;
  headline: string;
  description: string;
  image: ImageAsset;
  /** The part phones show, large enough to read. */
  phoneCrop: Region;
  caption: string;
  link: LinkItem;
}

export interface AutomationPage extends ServicePage {
  log: AutomationLogContent;
  offerings: {
    headline: string;
    description: string;
    /** Accessible name of the group jump bar. */
    navLabel: string;
    exampleNote: string;
    groups: OfferingGroup<ExplorerOffering>[];
  };
  /** The one workflow drawn on the night band. */
  workflow: { headline: string; label: string; steps: FlowStep[] };
  humanLine: HumanLineContent;
  proof: ProofContent;
  tools: { headline: string; sentence: string; links: LinkItem[] };
}

export interface SiteView {
  id: string;
  tab: string;
  image: ImageAsset;
  /** Height shown on wider screens, so the frame ends between blocks of the screenshot. */
  visibleHeight: number;
  phoneCrop: Region;
  caption: string;
}

export interface WebsitePage extends ServicePage {
  /** A made-up business site drawn in HTML for the hero. */
  example: {
    domain: string;
    brand: string;
    nav: string[];
    title: string;
    text: string;
    button: string;
    tiles: string[];
    caption: string;
  };
  views: { label: string; items: SiteView[] };
  project: { label: string; headline: string; description: string; link: LinkItem };
  offerings: {
    headline: string;
    description: string;
    groups: OfferingGroup[];
    /** Offerings shown with their example and full list; the rest stay compact. */
    featured: string[];
  };
  included: { headline: string; description: string; items: string[] };
  review: { headline: string; items: string[]; stack: string; link: LinkItem };
}
