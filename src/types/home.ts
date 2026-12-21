import { type CtaContent, type FaqItem, type ImageAsset, type LinkItem } from './content';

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
  /** lucide-react icon name, resolved in the section component. */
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

export interface FaqGroup {
  items: FaqItem[];
}

export interface HubTool {
  name: string;
  detail: string;
  icon: string;
}

export interface HomeContent {
  seo: {
    title: string;
    description: string;
    /** Social sharing text, when it differs from the search title and description. */
    openGraph?: { title: string; description: string };
    twitterDescription?: string;
  };
  hero: HeroContent;
  challenges: SectionIntro & {
    subtitle: string;
    image: {
      src: string;
      alt: string;
      width: number;
      height: number;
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
      /** How long the inquiry waited, shown between the two messages and counted up. */
      wait: string;
      waitSuffix: string;
      replyTime: string;
      reply: string;
      outcome: string;
    };
    /** Mobile shows the first four items; the rest sit behind this toggle. */
    toggle: { show: string; hide: string };
    items: IconItem[];
  };
  solutions: SectionIntro & { subtitle: string; tabs: SolutionTab[] };
  demo: SectionIntro & {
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
  };
  beforeAfter: SectionIntro & { before: BeforeAfterColumn; after: BeforeAfterColumn };
  security: SectionIntro & { items: IconItem[] };
  midCta: { title: string; highlight: string; description: string; cta: CtaContent; note: string };
  howItWorks: SectionIntro & {
    steps: IconItem[];
    /** Channels and tools the automation can connect to, subject to compatibility. */
    tools: { label: string; note: string; items: { name: string; icon: string }[] };
    cta: LinkItem;
  };
  about: SectionIntro & {
    body: string;
    founder: {
      name: string;
      role: string;
      company: string;
      /** Replaceable portrait. Set isPlaceholder to false once the real photo is in place. */
      photo: ImageAsset & { isPlaceholder: boolean };
      /** Direct business email. */
      email: string;
      /** Public LinkedIn profile. The link renders only when this is set. */
      linkedin?: LinkItem;
    };
    differencesTitle: HeadlineSegment[];
    differences: IconItem[];
  };
  faq: SectionIntro & {
    ctaPrompt: string;
    /** Button label; the link is always the shared booking link. */
    ctaLabel: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    headline: HeadlineSegment[];
    description: string;
    cta: CtaContent;
    reassurance: string;
    /** Tools in the order the automation uses them: inquiry, booking, reminder, record. */
    hub: {
      label: string;
      description: string;
      tools: [HubTool, HubTool, HubTool, HubTool];
    };
  };
}
