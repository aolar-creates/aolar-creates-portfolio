import { ui } from "@/content/ui";
import { pad, t, type Locale } from "@/lib/i18n";
import { bh } from "@/lib/rich-text";
import type { CasePage } from "@/types/case";
import { Illustration } from "../illustrations";
import { fn } from "../text";

const NAV = { ru: { prev: "Назад", next: "Вперёд" }, en: { prev: "Back", next: "Next" } };

/* Decisions: horizontal carousel of cards with a mini interface each (arrows → case-carousel engine). */
export function DecisionsSection({ pg, lang }: { pg: CasePage; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-decisions">
      <div className="dhead">
        <h2 className="bh">{bh(pg.decisionsTitle ? t(pg.decisionsTitle, lang) : ui[lang].decisionsTitle)}</h2>
        <div className="dnav">
          <button type="button" className="dprev" aria-label={NAV[lang].prev}>
            ←
          </button>
          <button type="button" className="dnext" aria-label={NAV[lang].next}>
            →
          </button>
        </div>
      </div>
      <div className="dcar">
        {pg.decisions.map((d, i) => (
          <article key={i} className={`dcard c${i + 1}`}>
            <div className={`dill ill-${d.ill || ""}`}>
              <Illustration set="decision" name={d.ill} lang={lang} />
            </div>
            <div className="dtx">
              <span className="dn">{pad(i + 1)}</span>
              <h3>{t(d.title, lang)}</h3>
              <p className="bp">{fn(t(d.problem, lang))}</p>
              <p className="bs">{fn(t(d.text, lang))}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
