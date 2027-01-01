import { type IndustrySlug, type ServiceSlug } from '@/config/routes';

import { type SolutionPanel } from './sections';

/**
 * Content shapes are plain serialisable data (no JSX, no functions) so they can
 * later come from a headless CMS without changing components.
 */
export type PublishStatus = 'draft' | 'published';

export interface ImageAsset {
  /** Path under /public or an absolute URL allowed by next.config images. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SeoMeta {
  /** Page title without the brand suffix; the root title template adds it. */
  title: string;
  /** 120 to 160 characters, unique per page. */
  description: string;
  /** Social sharing text, when it differs from the search title and description. */
  openGraph?: { title: string; description: string };
  twitterDescription?: string;
  noIndex?: boolean;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface CtaContent extends LinkItem {
  variant?: 'primary' | 'outline';
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** A card-sized description of a page, used by menus, hubs, the footer and the sitemap. */
interface PageEntry {
  name: string;
  /** One plain sentence: what it is and what the customer gets. */
  summary: string;
  /** Name from src/components/ui/Icon.tsx. */
  icon: string;
  status: PublishStatus;
}

/** One offering inside a parent service. It is a section of the parent page, not its own page. */
export interface ServiceOffering {
  /** Anchor id on the parent service page. */
  id: string;
  name: string;
  icon: string;
  /** Short line for menus and lists. */
  summary: string;
}

export interface ServiceEntry extends PageEntry {
  slug: ServiceSlug;
  offerings: readonly ServiceOffering[];
}

export interface IndustryEntry extends PageEntry {
  slug: IndustrySlug;
}

export type CaseStudyCategory = ServiceSlug;

export interface CaseStudy {
  slug: string;
  /** Only published entries get a page, a card and a sitemap entry. */
  status: PublishStatus;
  title: string;
  industry: string;
  category: CaseStudyCategory;
  /** What kind of project this is, shown wherever the project appears. */
  label: string;
  /** Explains the label in one or two sentences at the top of the page. */
  disclosure: string;
  summary: string;
  /** A screenshot or photo, or the key of an illustration drawn in the component layer. */
  featured: { image: ImageAsset } | { illustration: 'lumen' };
  overview: string[];
  /** `solvedBy` is the index of the `solution` item that answers this problem, when one does. */
  challenges: { title: string; detail: string; solvedBy?: number }[];
  solution: { title: string; description: string }[];
  implementation: { title: string; description: string }[];
  tools: string[];
  /**
   * `illustrates` is the index of the `solution` item a screenshot shows: the page places it
   * right under that part of the story. Screenshots without it close the story as a gallery.
   */
  screenshots: (ImageAsset & { caption: string; illustrates?: number })[];
  /** Example screens drawn from the project's own sample data, when there are no screenshots. */
  previews: { caption: string; panel: SolutionPanel }[];
  /** Verified results only, each with how it was measured. Empty hides the section. */
  outcomes: { value: string; label: string }[];
  outcomesNote?: string;
  relatedServices: { service: ServiceSlug; offeringIds: string[] }[];
  seo: SeoMeta;
}

export interface NavLink extends LinkItem {
  icon: string;
  description?: string;
}

export interface NavColumn {
  /** Column heading. It links to the parent page when `href` is set. */
  title?: string;
  href?: string;
  links: NavLink[];
}

export interface NavMenu {
  label: string;
  /** Section root: the menu shows as current on every page below it. */
  basePath: string;
  columns: NavColumn[];
  footer: LinkItem;
}

export type NavItem = LinkItem | NavMenu;

export interface NavigationContent {
  shortCta: string;
  items: NavItem[];
}

export interface FooterContent {
  description: string;
  /** `booking` adds the page's own booking link at the end of the group. */
  groups: { title: string; links: LinkItem[]; booking?: boolean }[];
}

export interface LegalPageContent {
  title: string;
  description: string;
  path: string;
  noIndex: boolean;
  /** Empty until the approved text is ready. */
  sections: { heading: string; paragraphs: string[]; link?: LinkItem }[];
}

export interface SocialLink {
  platform: 'linkedin' | 'instagram' | 'x' | 'youtube';
  url: string;
}
