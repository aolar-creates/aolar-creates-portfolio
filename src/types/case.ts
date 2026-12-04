import type { StaticImageData } from "next/image";
import type { Localized, Text } from "./content";

/*
  Content model of the long-read case pages (docs, requests, projects).
  Only the fields that the case page renders are described here; the
  content modules in src/content/projects/ use `satisfies CaseProject`.
*/

type L = Localized<string>;

/** Media item: a video prototype (.mp4/.webm) or a screenshot. */
export interface CaseMedia {
  kind?: "web" | "phone" | "plain" | "film";
  type?: "proto" | "shot";
  /** Video → "/media/..." string, image → static import, `null` → placeholder. */
  src: string | StaticImageData | null;
  poster?: string;
  hint?: L;
  caption?: L;
}

export interface CaseShowcase {
  layout?: "web" | "phones" | "phone";
  label?: L;
  /** "Title | accent" (midShow) or plain title. */
  title?: L;
  text?: L;
  /** Extra class on the section (e.g. "midshow"). */
  cls?: string;
  items: CaseMedia[];
}

export interface CaseStat {
  value: Text;
  label: L;
}

/** «Why» block, product + module columns whose text reveals word by word. */
export interface CaseWhyPart {
  k: L;
  name: Text;
  logo?: StaticImageData;
  logoDark?: StaticImageData;
  t: L;
}

export interface CaseWhySection {
  nav?: L;
  title: L;
  /** Columns («Product», «Module») — docs, requests. */
  parts?: CaseWhyPart[];
  /** Big lines; `{logo}` → product logo, `**x**` → highlighted module name — projects. */
  line?: L[];
  text?: L;
}

export interface CasePain {
  /** Illustration key (PNV). */
  v: string;
  h: L;
  d: L;
}

export interface CaseStartSection {
  nav?: L;
  title: L;
  text?: L;
  /** Two-column statement: [problem, need]. `**x**` → strong, `[[x]]` → selection. */
  duo?: [L, L];
  /** Question-and-answer layout with an illustration key (ILL), e.g. "chaos". */
  qa?: string;
  /** Three pains with illustrations (projects). */
  pains?: CasePain[];
}

export interface CaseUsers {
  nav?: L;
  /** Section heading ("a | b"); falls back to ui.whoTitle. */
  h?: L;
  title?: L;
  /** Numbered chain of the audiences above the cards. */
  chain?: boolean;
  items: { ill: string; t: L; d: L }[];
  note?: L;
}

export interface CaseResearch {
  nav?: L;
  title: L;
  /** Insight cards (projects). */
  ins?: { v: string; h: L; src?: L; do: L }[];
  /** Big numbers (docs, requests). */
  stats?: CaseStat[];
  note?: L;
  src?: L;
}

export interface CaseVoices {
  nav?: L;
  title: L;
  st: Record<string, L>;
  items: { q: L; who: L; st: string }[];
  note?: L;
  src?: L;
}

/** Competitors: hard-designed «four tools → one project» headline. */
export interface CaseCompete {
  nav?: L;
  title?: L;
  /** Tool name, category label, Iconsax icon, tile background, tile colour. */
  tools: { name: string; label: L; icon: string; bg: string; color: string }[];
  /** Headline around the hand-drawn arrow: [before, after]. */
  head: [L, L];
  /** Bold lead + rest of the description. */
  lead: L;
  desc: L;
  src?: L;
}

export interface CasePmt {
  nav?: L;
  title: L;
  kicker: L;
  lead: L;
  /** Title of the agent chat in the phone. */
  agent: L;
  /** Label above the agent rule column. */
  ruleLabel: L;
  scenes: { n: L; h: L; t: L; rule: L; pts?: Localized<string[]> }[];
  review: { h: L; n: L; cats: { h: L; d: L }[] };
}

export interface CaseTimeline {
  nav?: L;
  title: L;
  /** Kanban by year (projects); otherwise a simple line. */
  kanban?: boolean;
  items: { s?: L; date: L; text: L }[];
}

export interface CaseDecision {
  /** Illustration key (ILL). */
  ill: string;
  title: L;
  sub?: L;
  problem: L;
  text: L;
}

export interface CaseAi {
  nav?: L;
  title: L;
  film?: { src: string; poster: string; alt: L };
  why?: {
    stats: { v: string; l: L }[];
    /** Sentence around the three numbers: text, «16%», text, stats[0], text, stats[1], text. */
    sentence: Localized<[string, string, string, string]>;
    total: string;
    cols: { t: L; d: L }[];
    next: L;
  };
}

export interface CaseMobile {
  nav?: L;
  title: L;
  lead?: L;
  /** Label above the right column ("What happens"). */
  ruleLabel: L;
  steps: { s: L; h: L; d: L }[];
}

export interface CaseIntegrations {
  nav?: L;
  title: L;
  items: { t: Text; d: L }[];
  note?: L;
}

export interface CasePage {
  meta: { k: L; v: L }[];
  headline?: L;
  stand?: L;
  summary?: CaseStat[];
  /** Paper sheets flying over the «start» section (docs). */
  paper?: boolean;
  sections: [CaseWhySection, CaseStartSection];
  users?: CaseUsers;
  research?: CaseResearch;
  /** Insert the decisions right after the research block. */
  decisionsAt?: string;
  voices?: CaseVoices;
  compete?: CaseCompete;
  midShow?: CaseShowcase;
  pmt?: CasePmt;
  timeline?: CaseTimeline;
  decisionsTitle?: L;
  decisions: CaseDecision[];
  ai?: CaseAi;
  mobile?: CaseMobile;
  showcase?: CaseShowcase[];
  integrations?: CaseIntegrations;
  resultsBig?: L;
  results: CaseStat[];
  resultsSrc?: L;
  outcomes?: L[];
  learningsTitle?: L;
  learnings?: L;
  /** Kept for reference; footnotes are not shown on the live site. */
  footnotes?: unknown[];
}

/** Work card + long-read case page. */
export interface CaseProject {
  slug: string;
  type: L;
  year: string;
  title: L;
  text: L;
  metric: { value: string; label: L };
  tags: Localized<string[]>;
  style: string;
  grad: [string, string, string] | string[];
  /* Home work-card fields (read by the home page). */
  cover2?: { web: StaticImageData; ph?: StaticImageData };
  page: CasePage;
}
