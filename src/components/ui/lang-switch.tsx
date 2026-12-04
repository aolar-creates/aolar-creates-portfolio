"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, rememberLocale, type Locale } from "@/lib/i18n";

/*
  RU / EN switch. Navigates to the same page in the other locale, keeps the
  scroll position and suppresses the hero intro animation (body.no-intro),
  like the original. The choice is remembered (cookie for the server
  redirect on "/", localStorage for parity with the original).
*/
/** sessionStorage key holding the scroll position across a language switch. */
export const LANG_SWITCH_KEY = "langSwitchY";

export function LangSwitch({ lang }: { lang: Locale }) {
  const router = useRouter();
  const pathname = usePathname();

  const select = (next: Locale) => {
    if (next === lang) return;
    rememberLocale(next);
    document.body.classList.add("no-intro");
    try {
      sessionStorage.setItem(LANG_SWITCH_KEY, String(window.scrollY));
    } catch {}
    const rest = pathname.replace(/^\/(ru|en)(?=\/|$)/, "");
    router.push(`/${next}${rest}${location.hash}`, { scroll: false });
  };

  return (
    <div className="lang" role="group" aria-label="Language">
      {locales.map((l) => (
        <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => select(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
