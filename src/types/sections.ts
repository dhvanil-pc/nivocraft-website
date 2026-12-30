import {
  type CtaContent,
  type FaqItem,
  type ImageAsset,
  type LinkItem,
  type SeoMeta,
} from './content';
import { type IndustrySlug, type ServiceSlug } from '@/config/routes';

/** A piece of a heading. Accent segments render in the design's highlight colour. */
export interface HeadlineSegment {
  text: string;
  accent?: boolean;
}

export interface SectionIntro {
  eyebrow?: string;
  headline: HeadlineSegment[];
  description?: string;
}

export interface IconItem {
  /** Name from src/components/ui/Icon.tsx. */
  icon: string;
  title: string;
  description: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: HeadlineSegment[];
  description: string;
  primaryCta: CtaContent;
  secondaryCta: LinkItem;
  /** Short reassurance points shown under the buttons. */
  assurances: string[];
  image: { src: string; alt: string; width: number; height: number };
  /** Example conversation on the photo: an after-hours inquiry that ends as a booking. */
  notification: {
    /** When the inquiry arrived and why nobody was there to answer. */
    context: string;
    /** Marks the card as a made-up scenario. */
    label: string;
    question: string;
    reply: string;
    confirmation: string;
    outcome: string;
    detail: string;
    footer: string;
  };
}

export type SolutionMessage = {
  /** in: patient. out: assistant. stamp: time passing. check: a step the outcome depends on. */
  kind: 'in' | 'out' | 'stamp' | 'check';
  text: string;
};

interface SolutionPanelBase {
  title: string;
  meta: string;
  /** Shown last. A booking outcome must follow the availability check it depends on. */
  outcome: { title: string; detail: string };
}

export type SolutionPanel = SolutionPanelBase &
  (
    | { type: 'chat'; messages: SolutionMessage[] }
    | {
        type: 'booking';
        days: { label: string; day: number; selected?: boolean }[];
        slots: { label: string; selected?: boolean; unavailable?: boolean }[];
        check: string;
      }
    | { type: 'crm'; fields: { label: string; value: string }[] }
  );

export interface SolutionTab {
  icon: string;
  title: string;
  description: string;
  /** Challenge titles (from the Challenges section) this automation addresses. */
  solves: string[];
  panel: SolutionPanel;
}

export interface DemoFeature {
  /** Key of the miniature illustration drawn for this feature. */
  art: 'reply' | 'booking' | 'recovery' | 'handoff';
  title: string;
  description: string;
}

export interface BeforeAfterColumn {
  label: string;
  title: string;
  /** Row N of each column describes the same moment, so the cards line up. */
  rows: string[];
}

export interface HubTool {
  name: string;
  detail: string;
  icon: string;
}

export interface ChallengesContent extends SectionIntro {
  subtitle: string;
  image: ImageAsset & {
    /** CSS object-position that keeps the subject in frame when the photo is cropped. */
    focus?: string;
  };
  note: {
    label: string;
    /** Marks the card as a made-up scenario. */
    disclosure: string;
    time: string;
    question: string;
    status: string;
    /** How long the inquiry waited, shown between the two messages. */
    wait: string;
    waitSuffix: string;
    replyTime: string;
    reply: string;
    outcome: string;
  };
  /** Mobile shows the first four items; the rest sit behind this toggle. */
  toggle: { show: string; hide: string };
  items: IconItem[];
}

export interface SolutionsContent extends SectionIntro {
  subtitle: string;
  tabs: SolutionTab[];
}

export interface DemoContent extends SectionIntro {
  description: string;
  features: DemoFeature[];
  ctaLabel: string;
  /** Short reassurance under the button. */
  ctaNote: string;
  video: {
    /** Final demo video. While empty, the frame is a blank placeholder. */
    src?: string;
    /** Thumbnail for the final video. */
    poster?: string;
    /** Accessible name of the player. */
    label: string;
    /** Short note shown on the placeholder only. */
    placeholderNote: string;
  };
  /** The one visible note that the page's sample patients and bookings are fictional. */
  caption: string;
}

export interface BeforeAfterContent extends SectionIntro {
  before: BeforeAfterColumn;
  after: BeforeAfterColumn;
}

export interface SecurityContent extends SectionIntro {
  items: IconItem[];
}

export interface MidCtaContent {
  title: string;
  highlight: string;
  description: string;
  cta: CtaContent;
  note: string;
}

/** Channels and tools a build can connect to, subject to compatibility. */
export interface ToolsContent {
  label: string;
  note: string;
  items: { name: string; icon: string }[];
}

export interface HowItWorksContent extends SectionIntro {
  steps: IconItem[];
  tools?: ToolsContent;
  cta?: LinkItem;
}

export interface Founder {
  name: string;
  role: string;
  company: string;
  photo: ImageAsset;
  /** Direct business email. */
  email: string;
  /** Public LinkedIn profile. The link renders only when this is set. */
  linkedin?: LinkItem;
}

export interface AboutContent extends SectionIntro {
  body: string;
  founder: Founder;
  differencesTitle: HeadlineSegment[];
  differences: IconItem[];
}

export interface FaqContent extends SectionIntro {
  ctaPrompt: string;
  /** Button label; the link is always the shared booking link. */
  ctaLabel: string;
  items: FaqItem[];
}

export interface HubContent {
  label: string;
  description: string;
  /** Tools in the order the automation uses them: inquiry, booking, reminder, record. */
  tools: [HubTool, HubTool, HubTool, HubTool];
}

export interface FinalCtaContent {
  eyebrow: string;
  headline: HeadlineSegment[];
  description: string;
  cta: CtaContent;
  reassurance: string;
  /** Omit for a centered version without the picture. */
  hub?: HubContent;
}

export interface MedSpaPageContent {
  seo: SeoMeta;
  hero: HeroContent;
  challenges: ChallengesContent;
  solutions: SolutionsContent;
  demo: DemoContent;
  beforeAfter: BeforeAfterContent;
  security: SecurityContent;
  midCta: MidCtaContent;
  websites: WebsiteFeatureContent;
  howItWorks: HowItWorksContent;
  caseStudies: CaseStudiesIntro;
  about: AboutContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
}

/* ---------- Shared sections for the agency, service and industry pages ---------- */

export interface PageHeroContent {
  eyebrow?: string;
  headline: HeadlineSegment[];
  description: string;
  primaryCta?: CtaContent;
  secondaryCta?: LinkItem;
  assurances?: string[];
}

/** One step in a workflow picture: what happens, and what it means in this example. */
export interface FlowStep {
  icon: string;
  title: string;
  detail: string;
}

export interface SitePreviewContent {
  /** Example address in the browser bar. Always an example domain. */
  domain: string;
  brand: string;
  nav: string[];
  title: string;
  text: string;
  button: string;
  art: 'hvac' | 'med-spa' | 'house' | 'garden' | 'plumbing' | 'ac-unit' | 'storefront';
  form?: { title: string; fields: string[]; button: string };
  tiles?: string[];
}

export interface ChecklistRow {
  label: string;
  detail: string;
  state: 'done' | 'now' | 'later';
  tag: string;
}

/** The picture beside an offering. Each one is an example, never a client's screen. */
export type OfferingVisualContent =
  | { type: 'panel'; panel: SolutionPanel }
  | { type: 'flow'; title: string; steps: FlowStep[] }
  | { type: 'site'; site: SitePreviewContent }
  | { type: 'redesign'; before: string[]; after: string[] }
  | {
      type: 'admin';
      title: string;
      nav: string[];
      columns: [string, string, string];
      rows: [string, string, string][];
    }
  | { type: 'checklist'; title: string; meta: string; rows: ChecklistRow[] };

export interface OfferingDetail {
  /** Offering id from the service catalog; becomes the section anchor. */
  id: string;
  headline: string;
  description: string;
  /** A plain example from a business the reader will recognize. */
  example: string;
  includes: string[];
  visual: OfferingVisualContent;
}

export interface OfferingsContent extends SectionIntro {
  indexLabel: string;
  items: OfferingDetail[];
}

/** Situations an owner recognizes, each with what it costs and what we do about it. */
export interface ProblemsContent extends SectionIntro {
  items: { icon: string; problem: string; detail: string; fix: string }[];
}

export interface JourneyContent extends SectionIntro {
  /** Marks the story as made up. */
  disclosure: string;
  steps: { time: string; title: string; description: string; icon: string }[];
}

export interface FeatureListContent extends SectionIntro {
  items: IconItem[];
  link?: LinkItem;
}

/** Short statements with a check mark. */
export interface ChecklistContent extends SectionIntro {
  items: string[];
}

export interface RelatedPagesContent extends SectionIntro {
  items: (IconItem & { href: string })[];
}

export interface WebsiteFeatureContent extends SectionIntro {
  site: SitePreviewContent;
  items: { title: string; description: string }[];
  link: LinkItem;
}

export interface CaseStudiesIntro extends SectionIntro {
  slugs: string[];
  /** Where to go next, below the cards. */
  link?: LinkItem;
}

export interface ServicesOverviewContent extends SectionIntro {
  lanes: {
    slug: ServiceSlug;
    title: string;
    description: string;
    points: string[];
    linkLabel: string;
    visual: OfferingVisualContent;
  }[];
}

export interface ServiceCatalogContent extends SectionIntro {
  lanes: { slug: ServiceSlug; title: string; description: string; benefit: string }[];
}

/** A comparison table. Every row has one cell per column. */
export interface CompareContent extends SectionIntro {
  caption: string;
  columns: { label: string; href?: string }[];
  rows: { label: string; cells: string[] }[];
}

export interface IndustriesOverviewContent extends SectionIntro {
  panels: {
    slug: IndustrySlug;
    title: string;
    description: string;
    points: string[];
    linkLabel: string;
  }[];
}

export interface EmergenciesContent extends SectionIntro {
  rules: { when: string; then: string }[];
  note: string;
}

export interface TechStackContent {
  title: string;
  description: string;
  items: { name: string; why: string }[];
}

/** Ways to hire us for advice. The first one is the suggested start. */
export interface EngagementsContent extends SectionIntro {
  items: (IconItem & { id: string; meta: string })[];
}

/** The written document a consulting client receives, shown as an outline. */
export interface DeliverableContent extends SectionIntro {
  outline: { title: string; sections: { heading: string; text: string }[]; note: string };
}

export interface FitContent extends SectionIntro {
  fit: { title: string; items: string[] };
  notFit: { title: string; items: string[] };
}

/* ---------- One type per page ---------- */

interface PageContent {
  seo: SeoMeta;
  hero: PageHeroContent;
  finalCta: FinalCtaContent;
}

/** Name and type used in the page's Service structured data. */
interface ServicePageContent extends PageContent {
  service: { name: string; type: string };
  faq: FaqContent;
}

export interface HomePageContent extends PageContent {
  problems: ProblemsContent;
  services: ServicesOverviewContent;
  journey: JourneyContent;
  industries: IndustriesOverviewContent;
  caseStudies: CaseStudiesIntro;
  howItWorks: HowItWorksContent;
  about: AboutContent;
  faq: FaqContent;
}

export interface ServicesPageContent extends PageContent {
  catalog: ServiceCatalogContent;
  compare: CompareContent;
  together: SecurityContent;
  faq: FaqContent;
}

export interface AiAutomationPageContent extends ServicePageContent {
  offerings: OfferingsContent;
  journey: JourneyContent;
  included: ChecklistContent;
  tools: SectionIntro & ToolsContent;
  caseStudies: CaseStudiesIntro;
  limits: SecurityContent;
  related: RelatedPagesContent;
}

export interface WebsitePageContent extends ServicePageContent {
  offerings: OfferingsContent;
  included: ChecklistContent;
  howItWorks: HowItWorksContent;
  caseStudies: CaseStudiesIntro;
  stack: TechStackContent;
}

export interface ConsultingPageContent extends ServicePageContent {
  questions: { title: string; items: string[] };
  problems: ProblemsContent;
  engagements: EngagementsContent;
  deliverable: DeliverableContent;
  howItWorks: HowItWorksContent;
  compare: CompareContent;
  fit: FitContent;
}

export interface HvacPageContent extends ServicePageContent {
  beforeAfter: BeforeAfterContent;
  journey: JourneyContent;
  capabilities: FeatureListContent;
  emergencies: EmergenciesContent;
  websites: WebsiteFeatureContent;
  howItWorks: HowItWorksContent;
}

export interface IndustriesPageContent extends PageContent {
  overview: IndustriesOverviewContent;
  other: SectionIntro & { text: string };
}

export interface CaseStudiesPageContent extends PageContent {
  note: SectionIntro & { text: string };
}

export interface AboutPageContent extends PageContent {
  facts: { term: string; value: string }[];
  story: SectionIntro & { paragraphs: string[] };
  principles: SecurityContent;
  founder: SectionIntro & { paragraphs: string[] };
}
