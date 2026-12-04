import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { Controls } from "@/components/ui/controls";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { ui } from "@/content/ui";
import { homeHref, t, type Locale } from "@/lib/i18n";
import { accent, sel } from "@/lib/rich-text";
import type { CaseProject } from "@/types/case";
import { CaseEngines } from "./case-engines";
import { MidShow, ShowSection } from "./media";
import { DecisionsSection } from "./sections/decisions";
import { AiSection, MobileSection } from "./sections/docs-extras";
import { CompeteSection, ResearchSection, TimelineSection, VoicesSection } from "./sections/evidence";
import { IntegrationsSection, LearningsSection, Outro, ResultsSection } from "./sections/finale";
import { StartSection, UsersSection, WhySection } from "./sections/intro";
import { PmtSection } from "./sections/pmt";
import { fn, navLabel, num } from "./text";

/*
  Long-read case page (original renderCase() for docs, requests and projects).
  Block order: why → start → users → research → [decisions] → voices → compete →
  mid showcase → PMT agent → timeline → decisions → AI → mobile → showcases →
  integrations → results → learnings → outro. Blocks with an id feed the table of contents.
*/

interface Block {
  /** Section id without the `c-` prefix; blocks without a label are not in the TOC. */
  id?: string;
  label?: string;
  node: ReactNode;
}

const BACK = { ru: "Назад", en: "Back" };

export function CasePage({ p, lang }: { p: CaseProject; lang: Locale }) {
  const pg = p.page;
  const u = ui[lang];
  const nav = (o: { nav?: { ru: string; en: string }; title?: { ru: string; en: string } }) =>
    navLabel(t(o.nav || o.title, lang));

  const shows = pg.showcase || [];
  // The first web showcase becomes the hero media under the header.
  const heroShow = shows[0] && shows[0].layout === "web" ? shows[0] : null;

  const blocks: Block[] = [];
  const add = (id: string | undefined, label: string | undefined, node: ReactNode) => blocks.push({ id, label, node });

  add("why", nav(pg.sections[0]), <WhySection pg={pg} lang={lang} />);
  add("start", nav(pg.sections[1]), <StartSection pg={pg} lang={lang} />);
  if (pg.users) add("users", nav(pg.users), <UsersSection users={pg.users} lang={lang} />);
  if (pg.research) add("research", nav(pg.research), <ResearchSection r={pg.research} lang={lang} />);
  const decisions = <DecisionsSection pg={pg} lang={lang} />;
  if (pg.decisionsAt) add("decisions", u.decisions, decisions);
  if (pg.voices) add("voices", nav(pg.voices), <VoicesSection v={pg.voices} lang={lang} />);
  if (pg.compete) add("compete", nav(pg.compete), <CompeteSection c={pg.compete} lang={lang} />);
  if (pg.midShow) add(undefined, undefined, <MidShow sh={pg.midShow} lang={lang} grad={p.grad} />);
  if (pg.pmt) add("pmt", nav(pg.pmt), <PmtSection m={pg.pmt} lang={lang} />);
  if (pg.timeline) add("timeline", nav(pg.timeline), <TimelineSection tl={pg.timeline} lang={lang} />);
  if (!pg.decisionsAt) add("decisions", u.decisions, decisions);
  if (pg.ai) add("ai", nav(pg.ai), <AiSection ai={pg.ai} lang={lang} />);
  if (pg.mobile) add("mobile", nav(pg.mobile), <MobileSection m={pg.mobile} lang={lang} />);
  shows
    .filter((sh) => sh !== heroShow)
    .forEach((sh, i) =>
      add(i === 0 ? "show" : undefined, i === 0 ? u.shows : undefined, <ShowSection sh={sh} lang={lang} grad={p.grad} id={i === 0 ? "c-show" : undefined} />),
    );
  if (pg.integrations) add("integ", nav(pg.integrations), <IntegrationsSection ig={pg.integrations} lang={lang} />);
  add("results", u.results, <ResultsSection pg={pg} lang={lang} />);
  if (pg.learnings)
    add(
      "next",
      pg.learningsTitle ? t(pg.learningsTitle, lang).split("|")[0].replace(/[.\s]+$/, "") : u.learnings,
      <LearningsSection pg={pg} lang={lang} />,
    );

  const toc = blocks.filter((b) => b.id && b.label);
  const nums = pg.summary || pg.results.slice(0, 3);

  return (
    <article className="case" id="case" data-style={p.style}>
      <div className="cbar">
        <Link href={homeHref(lang, "work")} className="back">
          ← {u.back}
        </Link>
        <Controls lang={lang} />
      </div>
      <header className="lhead">
        <div className="lkick">
          <span>
            {u.caseLbl} · {t(p.title, lang)}
          </span>
          <span>
            {p.year} · {t(p.type, lang)}
          </span>
        </div>
        <h1>{accent(t(pg.headline || p.title, lang))}</h1>
        <div className="lrow">
          <p className="stand">{pg.stand ? t(pg.stand, lang) : sel(t(p.text, lang))}</p>
          <dl className="lmeta">
            {pg.meta.map((m, i) => (
              <div key={i}>
                <dt>{t(m.k, lang)}</dt>
                <dd>{t(m.v, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      {heroShow ? (
        <div className="heroshow">
          <ShowSection sh={heroShow} lang={lang} grad={p.grad} bare />
        </div>
      ) : null}
      <div className="bnums top lx reveal">
        {nums.map((x, i) => (
          <div key={i}>
            <b>{num(t(x.value, lang))}</b>
            <span>{fn(t(x.label, lang))}</span>
          </div>
        ))}
      </div>
      {toc.length > 4 ? (
        <nav className="ctoc" aria-label={u.toc}>
          <Link href={homeHref(lang, "work")} className="ctoc-back" aria-label={u.back}>
            <span aria-hidden="true">←</span>
            {BACK[lang]}
          </Link>
          {toc.map((b) => (
            <a key={b.id} href={`#c-${b.id}`} data-to={`c-${b.id}`}>
              {b.label}
            </a>
          ))}
        </nav>
      ) : null}
      <div className="lbody">
        {blocks.map((b, i) => (
          <Fragment key={i}>{b.node}</Fragment>
        ))}
      </div>
      <Outro slug={p.slug} lang={lang} />
      <RevealObserver />
      <CaseEngines slug={p.slug} lang={lang} />
    </article>
  );
}
