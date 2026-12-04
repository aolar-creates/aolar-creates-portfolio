import type { Localized } from "@/types/content";

export const locales = ["ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Cookie / localStorage key that stores the visitor's language choice. */
export const LANG_STORAGE_KEY = "lang";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/**
 * Resolves a localized value. Mirrors `t()` of the original artifact:
 * plain strings are returned as is, `{ ru, en }` objects are resolved
 * with an English fallback, `null`/`undefined` become an empty string.
 */
export function t(value: Localized<string> | string | null | undefined, lang: Locale): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.en ?? "";
}

/** Same as `t()` for arbitrary localized payloads (arrays, objects). */
export function tv<T>(value: Localized<T>, lang: Locale): T {
  return value[lang] ?? value.en;
}

export const homeHref = (lang: Locale, hash?: string) => `/${lang}${hash ? `#${hash}` : ""}`;
export const caseHref = (lang: Locale, slug: string) => `/${lang}/cases/${slug}`;

/** Two-digit counter used on work cards ("01 / 04"). */
export const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Resolves internal link shortcuts used in the content files:
 *   "#case-<slug>" → case page, "#work" / "#about" / "#contact" → home anchors.
 * Everything else (https:, mailto:) is returned unchanged.
 */
export function resolveHref(href: string, lang: Locale): string {
  if (href.startsWith("#case-")) return caseHref(lang, href.slice(6));
  if (href.startsWith("#")) return homeHref(lang, href.slice(1));
  return href;
}

/** `target`/`rel` for external links (same rule as the original `ext()`). */
export const externalProps = (url: string) =>
  /^https?:/.test(url) ? ({ target: "_blank", rel: "noopener" } as const) : {};

/** Remembers the visitor's language: cookie (server redirect on "/") + localStorage (parity with the original). */
export function rememberLocale(lang: Locale) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {}
  document.cookie = `${LANG_STORAGE_KEY}=${lang};path=/;max-age=31536000;samesite=lax`;
}
