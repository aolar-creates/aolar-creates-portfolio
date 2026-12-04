/*
  Types for the AI case landing (src/components/ai-landing) and its content
  module (src/content/projects/ai-landing.ts).
*/
import type { StaticImageData } from "next/image";
import type { Localized } from "@/types/content";

/** Stroke icon keys of the landing's small line-icon set (`ic()` in the original). */
export type AilIcon =
  | "ok" | "doc" | "cal" | "chart" | "spark" | "arrow" | "chev" | "sun" | "folder"
  | "list" | "coin" | "chat" | "users" | "search" | "flag" | "route";

/** Field icon keys of the quick-add card (mapped to Iconsax names via IXM). */
export type QuickFieldIcon = "folder" | "cal" | "list" | "users" | "spark" | "doc" | "chart" | "coin" | "ok" | "route" | "chat";

/** One scenario of the «One field» quick-add demo. */
export interface QuickScenario {
  tab: string;
  say: string;
  file?: string | string[];
  ag: string;
  /** [icon, label, value] */
  f: [QuickFieldIcon, string, string][];
  btn: string;
}

/** One callout of the home anatomy video: [time s, column, x, y, title, text, sub-points?]. */
export type AnatomyCallout =
  | [number, "l" | "r", number, number, string, string]
  | [number, "l" | "r", number, number, string, string, [number, string, string][]];

/** One router chat example: [agent index, question, answer]. */
export type RouterExample = [number, string, string];

/** One economics row: [item, value, how it works, takeaway]. */
export type EconRow = [string, string, string, string];

export interface AilImage {
  src: StaticImageData;
  /** Caption / title. */
  title: Localized;
}

/** Image keys of the onboarding flow strip (files in src/assets/ai/cl). */
export type AilFlowKey = "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "h5";

export interface AiLandingCopy {
  toc: { quick: Localized; routing: Localized; back: Localized };
  hero: {
    chat: Localized;
    general: Localized;
    hello: Localized;
    helloAsk: Localized;
    day: Localized;
    placeholder: Localized;
  };
  quick: {
    pill: Localized;
    title: Localized;
    lead: Localized;
    scenarios: Localized<QuickScenario[]>;
    share: Localized;
    growth: Localized;
    source: Localized;
  };
  before: {
    pill: Localized;
    title: Localized;
    altPrefix: Localized;
    shots: AilImage[];
    problems: Localized<[string, string][]>;
    web: { kicker: Localized; title: Localized; text: Localized; alt: Localized; src: StaticImageData };
  };
  concept: {
    pill: Localized;
    title: Localized;
    badge: Localized;
    lead: Localized;
    principles: Localized<[string, string][]>;
    flowTitle: Localized;
    /** [image key, title, text] */
    flow: Localized<[AilFlowKey, string, string][]>;
    images: Record<AilFlowKey, StaticImageData>;
  };
  anatomy: {
    pill: Localized;
    title: Localized;
    lead: Localized;
    videoLabel: Localized;
    callouts: Localized<AnatomyCallout[]>;
    quote: { before: Localized; mark: Localized; after: Localized; caption: Localized };
    uxKicker: Localized;
    uxTitle: Localized;
    uxList: Localized<[string, string][]>;
  };
  timeline: { today: Localized; range: Localized; views: Localized<string[]> };
  results: { shared: Localized; picked: Localized };
  bench: { lead: Localized };
  agents: { lead: Localized; character: Localized };
  marquee: {
    title: Localized;
    /** Extra integrations appended to the content ones: [name, description]. */
    extra: Localized<[string, string][]>;
    /** Shorter descriptions by integration name. */
    short: Localized<Record<string, string>>;
  };
  router: {
    pill: Localized;
    title: Localized;
    text: Localized;
    stats: Localized<[string, string][]>;
    examples: Localized<RouterExample[]>;
  };
  econ: { questions: Localized<string[]>; rows: Localized<EconRow[]> };
  take: {
    pill: Localized;
    title: Localized;
    principles: Localized<[string, string][]>;
    next: Localized;
  };
}
