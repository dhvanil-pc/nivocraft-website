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

export interface HomeHeroContent {
  headline: string;
  description: string;
  primaryCta: CtaContent;
  secondaryLink: LinkItem;
  facts: string[];
  email: string;
  screenshot: HomeScreenshot;
}

export interface HomeServicesContent {
  headline: string;
  description: string;
  startLabel: string;
  receiveLabel: string;
  items: {
    slug: ServiceSlug;
    name: string;
    startIf: string;
    receive: string[];
    linkLabel: string;
  }[];
}

export interface HomeDemoContent {
  headline: string;
  description: string;
  disclosure: string;
  stepsLabel: string;
  steps: { time: string; title: string; description: string; sample: string }[];
}

export interface HomeProjectContent {
  label: string;
  headline: string;
  description: string;
  facts: { term: string; value: string }[];
  screenshots: (HomeScreenshot & { heading: string })[];
  link: LinkItem;
}

export interface HomeMedSpaContent {
  headline: string;
  description: string;
  situations: { situation: string; answer: string }[];
  link: LinkItem;
}

export interface HomeFounderContent {
  headline: string;
  note: string;
  link: LinkItem;
  photo: ImageAsset;
}

export interface HomeProcessContent {
  headline: string;
  receiveLabel: string;
  steps: { title: string; description: string; receive: string }[];
}

export interface HomePageContent {
  seo: SeoMeta;
  hero: HomeHeroContent;
  services: HomeServicesContent;
  demo: HomeDemoContent;
  project: HomeProjectContent;
  medSpa: HomeMedSpaContent;
  founder: HomeFounderContent;
  process: HomeProcessContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
}
