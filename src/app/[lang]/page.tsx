import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { LegacyHashRedirect } from "@/components/sections/legacy-hash-redirect";
import { SiteFooter } from "@/components/sections/site-footer";
import { Work } from "@/components/sections/work";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { caseProjects } from "@/content/projects";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { alternates: { canonical: `/${lang}`, languages: { ru: "/ru", en: "/en" } } };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <Hero lang={lang} />
      <Work lang={lang} />
      <About lang={lang} />
      <Contact lang={lang} />
      <SiteFooter lang={lang} />
      <RevealObserver extraCount=".metric .big" />
      <LegacyHashRedirect lang={lang} slugs={caseProjects.map((p) => p.slug)} />
    </>
  );
}
