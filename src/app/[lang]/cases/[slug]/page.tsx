import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiLanding } from "@/components/ai-landing/ai-landing";
import { CasePage } from "@/components/case/case-page";
import { SiteFooter } from "@/components/sections/site-footer";
import { caseProjects, getProject } from "@/content/projects";
import { person } from "@/content/site";
import { caseHref, isLocale, locales, t } from "@/lib/i18n";
import type { CaseProject } from "@/types/case";

/* Case study pages: /ru/cases/<slug>, /en/cases/<slug>. Only existing cases are generated. */

export const dynamicParams = false;

export function generateStaticParams() {
  return caseProjects.map((p) => ({ slug: p.slug }));
}

/** Card text without inline markup ([[sel]], **bold**, *accent*). */
const plainText = (s: string) => s.replace(/\[\[(.+?)\]\]/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*/g, "");

export async function generateMetadata({ params }: PageProps<"/[lang]/cases/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(lang) || !p?.page) return {};
  const title = `${t(p.title, lang)} — ${t(person.name, lang)}`;
  const description = plainText(t(p.text, lang));
  return {
    title,
    description,
    alternates: {
      canonical: caseHref(lang, slug),
      languages: Object.fromEntries(locales.map((l) => [l, caseHref(l, slug)])),
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: caseHref(lang, slug),
      locale: lang === "ru" ? "ru_RU" : "en_US",
      siteName: t(person.name, lang),
    },
  };
}

export default async function CaseRoute({ params }: PageProps<"/[lang]/cases/[slug]">) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(lang) || !p?.page) notFound();
  // As in the original, the site footer follows the case article.
  return (
    <>
      {slug === "ai" ? <AiLanding lang={lang} /> : <CasePage p={p as CaseProject} lang={lang} />}
      <SiteFooter lang={lang} />
    </>
  );
}
