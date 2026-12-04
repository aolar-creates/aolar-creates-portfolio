import { NextResponse, type NextRequest } from "next/server";
import { LANG_STORAGE_KEY, defaultLocale, isLocale, type Locale } from "@/lib/i18n";

/**
 * Sends visitors of locale-less URLs (e.g. "/") to "/ru/…" or "/en/…".
 * Same rule as the original site: a saved choice wins, otherwise the
 * browser language ("ru*" → Russian, anything else → English).
 */
function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LANG_STORAGE_KEY)?.value;
  if (isLocale(saved)) return saved;
  const first = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase();
  if (!first) return defaultLocale;
  return first.startsWith("ru") ? "ru" : "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split("/")[1];
  if (isLocale(segment)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, static media and metadata files (anything with an extension).
  matcher: ["/((?!_next|media|.*\\..*).*)"],
};
