"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ui } from "@/content/ui";
import { defaultLocale, homeHref, isLocale } from "@/lib/i18n";

/*
  404 content: the case page header reused (no new design). Client component:
  the locale is read from the URL prefix, so it also works in global-not-found.
*/
const COPY = {
  ru: { title: "Страница *не найдена*", text: "Такой страницы нет. Все кейсы — на главной." },
  en: { title: "Page *not found*", text: "This page doesn’t exist. All case studies are on the home page." },
};

const noopSubscribe = () => () => {};

export function NotFoundContent() {
  // The global 404 is prerendered without a URL: the locale is resolved on the client.
  const segment = useSyncExternalStore(
    noopSubscribe,
    () => location.pathname.split("/")[1],
    () => defaultLocale,
  );
  const lang = isLocale(segment) ? segment : defaultLocale;
  const [a, b] = COPY[lang].title.split("*");
  return (
    <article className="case" id="case">
      <div className="cbar">
        <Link href={homeHref(lang, "work")} className="back">
          ← {ui[lang].back}
        </Link>
      </div>
      <header className="lhead">
        <div className="lkick">
          <span>404</span>
        </div>
        <h1>
          {a}
          <i>{b}</i>
        </h1>
        <div className="lrow">
          <p className="stand">{COPY[lang].text}</p>
        </div>
      </header>
    </article>
  );
}
