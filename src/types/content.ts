/** A value with a Russian and an English version. */
export type Localized<T = string> = { ru: T; en: T };

/** A string that is either language-neutral or localized. */
export type Text = string | Localized<string>;

type L = Localized<string>;

export interface Person {
  name: L;
  role: L;
  city: L;
  timezone: string;
  utc: string;
  email: string;
  /** Public CV URL. `null` → the CV button becomes "CV on request" (mailto). */
  cv: string | null;
  open: boolean;
  format: L;
  domains: L;
  notDomains: L;
  work: { intro: L; items: { k: string; h: L; d: L }[] };
  education: L;
  languages: L;
  /** ISO date, used to compute experience length in the phone mini app. */
  careerStart: string;
  careerPath: L;
  team: L;
  tools: { k: string; n: string; d: L }[];
  proud: L;
  argue: L;
  argueExample: L;
  ds: L;
  metrics: { how: L; example: L };
  process: { intro: L; steps: { h: L; d: L }[] };
  seeking: L;
}

export interface Strength {
  title: L;
  text: L;
  proof: string;
}

export interface SiteLink {
  label: Text;
  url: string;
}

export interface Experience {
  company: Text;
  role: L;
  years: L;
}

export interface Skills {
  /** "Title | grey part" */
  title: L;
  items: { h: L; d: L; p: L; link?: string }[];
  tools: string[];
}

export interface Stats {
  title: L;
  items: { v: string; l: L }[];
  foot: L;
}
