import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { LangSwitch } from "./lang-switch";
import { ThemeToggle } from "./theme-toggle";

/** Theme toggle + language switch (`.ctrls`), used in the hero and on case pages. */
export function Controls({ lang }: { lang: Locale }) {
  return (
    <div className="ctrls">
      <ThemeToggle label={ui[lang].theme} />
      <LangSwitch lang={lang} />
    </div>
  );
}
