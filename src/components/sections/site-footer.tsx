import { person } from "@/content/site";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { CurrentYear, ToTopButton } from "./footer-controls";

/* Home footer (original `renderAll`). */
export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="footer" id="footer">
      <span>
        {t(person.name, lang)} · {t(person.role, lang)}
      </span>
      <ToTopButton label={`${ui[lang].toTop} ↑`} />
      <CurrentYear />
    </footer>
  );
}
