import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import { person } from "@/content/site";
import { InlineScript } from "@/components/ui/inline-script";
import { LangSwitchRestore } from "@/components/ui/lang-switch-restore";
import { isLocale, locales, t } from "@/lib/i18n";
import { THEME_COLOR, siteUrl, themeInitScript } from "@/lib/site";
import "../globals.css";

export const dynamicParams = false;

/** Fonts needed for the first screen, per language (see src/styles/00-fonts.css). */
const PRELOAD_FONTS = {
  ru: ["/fonts/inter-latin.woff2", "/fonts/inter-cyrillic.woff2", "/fonts/inter-tight-latin.woff2", "/fonts/inter-tight-cyrillic.woff2"],
  en: ["/fonts/inter-latin.woff2", "/fonts/inter-tight-latin.woff2"],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const description = {
  ru: "Алина Оларь — продуктовый дизайнер. Делаю сложные B2B и AI-продукты понятными для людей и выгодными для бизнеса.",
  en: "Alina Olar — product designer. I make complex B2B and AI products clear for people and profitable for business.",
};
const ogTitle = { ru: "Алина Оларь — продуктовый дизайнер", en: "Alina Olar — Product Designer" };
const ogDescription = {
  ru: "Делаю сложные B2B и AI-продукты понятными для людей и выгодными для бизнеса. Кейсы, опыт и контакты.",
  en: "I make complex B2B and AI products clear for people and profitable for business. Case studies, experience and contacts.",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: siteUrl,
    title: `${t(person.name, lang)} — ${t(person.role, lang)}`,
    description: description[lang],
    openGraph: {
      type: "website",
      title: ogTitle[lang],
      description: ogDescription[lang],
      locale: lang === "ru" ? "ru_RU" : "en_US",
      siteName: t(person.name, lang),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: THEME_COLOR.light,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={themeInitScript} />
        {PRELOAD_FONTS[lang].map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="" />
        ))}
      </head>
      <body>
        {children}
        <LangSwitchRestore />
        {/* Vercel Web Analytics: only on production deployments (the script is served by Vercel). */}
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
