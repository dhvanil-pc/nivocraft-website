import { type IndustrySlug, type ServiceSlug } from '@/config/routes';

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
  ogImage?: ImageAsset;
  noIndex?: boolean;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface CtaContent extends LinkItem {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
}

export interface HeroContent {
  eyebrow?: string;
  headline: string;
  description: string;
  primaryCta: CtaContent;
  secondaryCta?: CtaContent;
  image?: ImageAsset;
}

export interface FeatureItem {
  title: string;
  description: string;
  /** lucide-react icon name, resolved in the component layer. */
  icon?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CtaBlockContent {
  headline: string;
  description?: string;
  cta: CtaContent;
}

export interface IndustryContent {
  slug: IndustrySlug;
  name: string;
  status: PublishStatus;
  seo: SeoMeta;
  hero: HeroContent;
  challenges: FeatureItem[];
  solutions: (FeatureItem & { service?: ServiceSlug })[];
  faqs: FaqItem[];
  finalCta: CtaBlockContent;
}

export interface ServiceContent {
  slug: ServiceSlug;
  name: string;
  status: PublishStatus;
  seo: SeoMeta;
  /** One sentence used in cards and Service JSON-LD. */
  summary: string;
  hero: HeroContent;
  benefits: FeatureItem[];
  industries: IndustrySlug[];
  faqs: FaqItem[];
  finalCta: CtaBlockContent;
}

export interface NavigationContent {
  primary: LinkItem[];
  cta: CtaContent;
}

export interface FooterContent {
  description: string;
  groups: { title: string; links: LinkItem[] }[];
  legal: LinkItem[];
}

export interface LegalPageContent {
  title: string;
  description: string;
  path: string;
  noIndex: boolean;
  /** Empty until the approved text is ready. */
  sections: { heading: string; paragraphs: string[] }[];
}

export interface SocialLink {
  platform: 'linkedin' | 'instagram' | 'x' | 'youtube';
  url: string;
}
