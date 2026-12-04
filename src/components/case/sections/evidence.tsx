import { Fragment } from "react";
import { Ix } from "@/components/ui/iconsax";
import { t, type Locale } from "@/lib/i18n";
import { bh } from "@/lib/rich-text";
import type { CaseCompete, CaseResearch, CaseTimeline, CaseVoices } from "@/types/case";
import { vars } from "../style";
import { fn, num } from "../text";

/* Research: insight cards (projects) or big numbers (docs, requests). */
export function ResearchSection({ r, lang }: { r: CaseResearch; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-research">
      <h2 className="bh">{bh(t(r.title, lang))}</h2>
      {r.ins ? (
        <div className="insg">
          {r.ins.map((x, i) => (
            <div key={i} className="insg-c" style={vars({ "--i": i })}>
              <b>{x.v}</b>
              <p>{t(x.h, lang)}</p>
              <div className="insg-d">
                <i>→</i>
                {t(x.do, lang)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="bnums four">
            {(r.stats || []).map((x, i) => (
              <div key={i}>
                <b>{num(t(x.value, lang))}</b>
                <span>{fn(t(x.label, lang))}</span>
              </div>
            ))}
          </div>
          {r.note ? <p className="jnote narrow">{fn(t(r.note, lang))}</p> : null}
        </>
      )}
      {r.src ? <p className="dsrc">{t(r.src, lang)}</p> : null}
    </section>
  );
}

/* Voices of customers with the status of each request. */
export function VoicesSection({ v, lang }: { v: CaseVoices; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-voices">
      <h2 className="bh">{bh(t(v.title, lang))}</h2>
      <div className="vx">
        {v.items.map((x, i) => (
          <figure key={i} className={`vx-c ${x.st}`} style={vars({ "--i": i })}>
            <blockquote>«{t(x.q, lang)}»</blockquote>
            <figcaption>
              <span>{t(x.who, lang)}</span>
              <em>{t(v.st[x.st], lang)}</em>
            </figcaption>
          </figure>
        ))}
      </div>
      {v.note ? <p className="jnote">{t(v.note, lang)}</p> : null}
      {v.src ? <p className="dsrc">{t(v.src, lang)}</p> : null}
    </section>
  );
}

/* Competitors: «four tools → one project», the arrow draws itself when visible (`.cvh.go`). */
export function CompeteSection({ c, lang }: { c: CaseCompete; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-compete">
      <div className="cmpx cmpx-one">
        <div className="cv5 cvh">
          <p>
            {c.tools.map((m, k) => (
              <Fragment key={k}>
                {k > 0 && " "}
                <s style={vars({ "--k": k })}>{m.name}</s>
              </Fragment>
            ))}
          </p>
          <h2 className="cvh-t">
            {t(c.head[0], lang)}{" "}
            <i className="cvh-mk" aria-label="→">
              <svg viewBox="0 0 128 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="a" pathLength={1} d="M7 37c14-5 27-3 41-5 17-2 31 1 46-2 8-1 15-1 23-2" strokeWidth={9} />
                <path className="b" pathLength={1} d="M93 13c7 6 14 11 24 17-9 5-17 11-25 19" strokeWidth={9} />
              </svg>
            </i>{" "}
            {t(c.head[1], lang)}
          </h2>
          <p className="cvh-d">
            <b>{t(c.lead, lang)}</b> {t(c.desc, lang)}
          </p>
          <div className="cv5-m">
            {c.tools.map((m, k) => (
              <span key={k} style={vars({ "--k": k })}>
                <i className="cv-t" style={{ background: m.bg, color: m.color, width: 20, height: 20 }}>
                  <Ix name={m.icon} size={10} />
                </i>
                {t(m.label, lang)}
              </span>
            ))}
          </div>
        </div>
      </div>
      {c.src ? <p className="dsrc">{t(c.src, lang)}</p> : null}
    </section>
  );
}

const NOW = { ru: "Сейчас", en: "Now" };

/* Product path: kanban by year (projects) or a simple line (docs, requests). */
export function TimelineSection({ tl, lang }: { tl: CaseTimeline; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-timeline">
      <h2 className="bh">{bh(t(tl.title, lang))}</h2>
      {tl.kanban ? <Kanban tl={tl} lang={lang} /> : (
        <ol className="tline">
          {tl.items.map((x, i) => (
            <li key={i}>
              <span>{t(x.date, lang)}</span>
              <p>{fn(t(x.text, lang))}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Kanban({ tl, lang }: { tl: CaseTimeline; lang: Locale }) {
  const ev = tl.items.map((x) => ({ y: (t(x.date, lang).match(/\d{4}/) || [""])[0], x }));
  const ys = [...new Set(ev.map((e) => e.y))];
  let n = 0;
  return (
    <div className="kbn" style={vars({ "--cols": ys.length })}>
      {ys.map((y, ci) => {
        const es = ev.filter((e) => e.y === y);
        return (
          <div key={y} className={`kbn-col${ci === ys.length - 1 ? " last" : ""}`}>
            <div className="kbn-h">
              <b>{y}</b>
              <span>{es.length}</span>
            </div>
            <div className="kbn-l">
              {es.map((e, k) => {
                const cur = ci === ys.length - 1 && k === es.length - 1;
                return (
                  <article key={k} className={`kbn-c${cur ? " cur" : ""}`} style={vars({ "--n": n++ })}>
                    <div className="kbn-t">
                      <em>{t(e.x.date, lang)}</em>
                      {cur ? <i>{NOW[lang]}</i> : <u>✓</u>}
                    </div>
                    <h4>{t(e.x.s || e.x.date, lang)}</h4>
                    <p>{fn(t(e.x.text, lang))}</p>
                  </article>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
