import Link from "next/link";
import { Outro } from "@/components/case/sections/finale";
import { Controls } from "@/components/ui/controls";
import { aiProject } from "@/content/projects/ai";
import { aiLanding } from "@/content/projects/ai-landing";
import { ui } from "@/content/ui";
import { homeHref, t, type Locale } from "@/lib/i18n";
import { AiAgents } from "./agents";
import { AiAnatomy } from "./anatomy";
import { AiBench } from "./bench";
import { AiDecisions } from "./decisions";
import { AiLandingEngines } from "./engines";
import { AiHero } from "./hero";
import {
  AiBefore,
  AiConcept,
  AiEcon,
  AiMarquee,
  AiQuick,
  AiResults,
  AiRouter,
  AiStrip,
  AiTake,
  AiTimeline,
} from "./sections";
import { AiToc } from "./toc";

/*
  AI case landing (/[lang]/cases/ai), port of the original renderAiLanding().
  Order: hero, proof strip, chapter nav, one field, before, concept, anatomy,
  timeline, decisions, results, benchmark, agents, integrations, router,
  economics, takeaway, then the shared case outro. Section ids (c-x1…c-x13)
  and chapter numbers follow the original.
*/

export function AiLanding({ lang }: { lang: Locale }) {
  const pg = aiProject.page;
  const u = ui[lang];
  const ev = pg.arch.eval;
  const tocItems: [string, string][] = [
    ["c-x1", t(aiLanding.toc.quick, lang)],
    ["c-x2", t(aiLanding.before.pill, lang)],
    ["c-x3", t(aiLanding.concept.pill, lang)],
    ["c-x4", t(aiLanding.anatomy.pill, lang)],
    ["c-x5", t(pg.timeline.nav, lang)],
    ["c-x6", lang === "ru" ? "Решения" : "Decisions"],
    ["c-x7", lang === "ru" ? "Результаты" : "Results"],
    ["c-x9", t(pg.agents.nav, lang)],
    ["c-x11", t(aiLanding.toc.routing, lang)],
    ["c-x12", t(pg.econ.nav, lang)],
    ["c-x13", t(aiLanding.take.pill, lang)],
  ];
  return (
    <article className="case" id="case" data-style="ail">
      <div className="cbar">
        <Link href={homeHref(lang, "work")} className="back">
          ← {u.back}
        </Link>
        <Controls lang={lang} />
      </div>
      <div className="x">
        <AiHero lang={lang} />
        <AiStrip lang={lang} />
        <AiToc label={u.toc} backHref={homeHref(lang, "work")} backLabel={u.back} back={t(aiLanding.toc.back, lang)} items={tocItems} />
        <AiQuick lang={lang} n={1} />
        <AiBefore lang={lang} n={2} />
        <AiConcept lang={lang} n={3} />
        <AiAnatomy lang={lang} n={4} />
        <AiTimeline lang={lang} n={5} />
        <AiDecisions lang={lang} n={6} />
        <AiResults lang={lang} n={7} />
        <AiBench
          title={t(ev.h, lang)}
          lead={`${t(aiLanding.bench.lead, lang)} ${t(ev.n, lang)}.`}
          why={t(ev.why, lang)}
          cols={ev.cols[lang]}
          rows={ev.rows.map((r) => ({ name: typeof r.m === "string" ? r.m : t(r.m, lang), p: r.p, r: r.r, pl: "pl" in r ? r.pl : undefined, win: "win" in r ? r.win : undefined }))}
        />
        <AiAgents lang={lang} n={8} />
        <AiMarquee lang={lang} />
        <AiRouter lang={lang} n={9} />
        <AiEcon lang={lang} n={10} />
        <AiTake lang={lang} n={11} />
      </div>
      <Outro slug="ai" lang={lang} />
      <AiLandingEngines lang={lang} />
    </article>
  );
}
