import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { Localized } from "@/types/content";

/** Scripted topics of the hero phone mini app («Знакомство с Алиной»). */
export type PhoneIntent =
  | "who"
  | "strong"
  | "main"
  | "ai"
  | "tools"
  | "proud"
  | "argue"
  | "ds"
  | "metrics"
  | "work"
  | "edu"
  | "lang"
  | "process"
  | "exp"
  | "domain"
  | "format"
  | "now"
  | "contact"
  | "hobby"
  | "where";

/** An intent, or "fallback" when a free-text question matches nothing. */
export type PhoneAnswerKey = PhoneIntent | "fallback";

export interface AlinaApp {
  placeholder: Localized;
  questions: { q: Localized; intent: PhoneIntent }[];
  /** Rotating hints shown inside the empty input. */
  rotate: Localized<string[]>;
  /** `null` → the "hobby" question answers with contact buttons. */
  hobby: Localized | null;
  /** Free-text matching: substrings per intent, checked in object order. */
  keys: Record<PhoneIntent, string[]>;
  fallback: Localized;
  /** Copy of the scripted answers that is not taken from the person data. */
  copy: {
    mainLead: Localized;
    aiMore: Localized;
    toolsLead: Localized;
    /** `{dur}` is replaced with the computed experience length. */
    expSince: Localized;
    whereBefore: Localized;
    whereAfter: Localized;
    contactLead: Localized;
    hobbyLead: Localized;
    typing: Localized;
    back: Localized;
  };
}

export interface PhoneTask {
  title: Localized;
  sub: Localized;
  /** "#case-<slug>" / "#work" shortcuts, "cv", "email" or an absolute URL. */
  link: string;
}

export interface PhoneContent {
  title: Localized;
  sub: Localized;
  doneSub: Localized;
  tasks: PhoneTask[];
}

/** Serializable props of the client phone mini app, resolved for one language. */
export interface PhoneAppProps {
  lang: Locale;
  /** Initials shown next to the answers. */
  ini: string;
  /** Phone greeting; "\n" marks a forced line break in the heading. */
  title: string;
  sub: string;
  doneSub: string;
  tasks: { title: string; sub: string; href: string | null }[];
  questions: { q: string; intent: PhoneIntent }[];
  rotate: string[];
  placeholder: string;
  /** `alinaApp.keys` as entries, to keep the matching order explicit. */
  keys: [PhoneIntent, string[]][];
  /** Server-rendered answers, one per intent + fallback. */
  answers: Record<PhoneAnswerKey, ReactNode>;
  labels: { of: string; done: string; write: string; back: string; typing: string };
}

/** The fields of a project that the home page reads (work cards, phone answers). */
export interface HomeProject {
  slug: string;
  type: Localized;
  year: string;
  title: Localized;
  text: Localized;
  metric?: { value: string; label: Localized };
  tags?: Localized<string[]>;
  grad?: string[];
  status?: Localized;
  cover2?: { web?: StaticImageData; ph?: StaticImageData; ph2?: StaticImageData };
  page?: unknown;
}
