import type { MetadataRoute } from "next";
import { caseProjects } from "@/content/projects";
import { caseHref, homeHref, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => new URL(path, siteUrl).toString();
  const paths: ((lang: (typeof locales)[number]) => string)[] = [
    (lang) => homeHref(lang),
    ...caseProjects.map((p) => (lang: (typeof locales)[number]) => caseHref(lang, p.slug)),
  ];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: abs(path(lang)),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, abs(path(l))])) },
    })),
  );
}
