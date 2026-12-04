import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Ix } from "@/components/ui/iconsax";
import { aiProject } from "@/content/projects/ai";
import { aiLanding } from "@/content/projects/ai-landing";
import { t, tv, type Locale } from "@/lib/i18n";
import { bh, md } from "@/lib/rich-text";
import img_gmail from "@/assets/brand/gmail.png";
import { LGC, SIL } from "./logos";
import { Pill } from "./parts";
import { QuickDemo } from "./quick-demo";
import { RouterPhone } from "./router-phone";

/* Static sections of the AI landing (renderAiLanding, app.js 980–1563). */

const pg = aiProject.page;
const A = aiLanding;

/* ---------- proof strip ---------- */
export function AiStrip({ lang }: { lang: Locale }) {
  return (
    <section className="x-strip">
      {pg.summary.map((s) => (
        <div key={s.value + s.label.en}>
          <b>{s.value}</b>
          <span>{t(s.label, lang)}</span>
        </div>
      ))}
    </section>
  );
}

/* ---------- «One field» ---------- */
export function AiQuick({ lang, n }: { lang: Locale; n: number }) {
  const Q = A.quick;
  return (
    <QuickDemo
      scenarios={tv(Q.scenarios, lang)}
      head={
        <>
          <Pill k="chat" n={n}>
            {t(Q.pill, lang)}
          </Pill>
          <h2>{bh(t(Q.title, lang))}</h2>
          <p>{t(Q.lead, lang)}</p>
        </>
      }
    >
      <div className="x-dfn x-qfn">
        <div className="x-qm">
          <b>1/3</b>
          <span className="x-qm-seg" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
          </span>
          <p>{t(Q.share, lang)}</p>
        </div>
        <div className="x-qm">
          <b>
            5% <em>→</em> <span className="x-qm-n">40</span>%
          </b>
          <span className="x-qm-dots" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} className={i === 0 ? "a" : i < 8 ? "b" : ""} style={{ "--i": i } as CSSProperties} />
            ))}
          </span>
          <p>{t(Q.growth, lang)}</p>
        </div>
        <span className="x-qs-src">{t(Q.source, lang)}</span>
      </div>
    </QuickDemo>
  );
}

/* ---------- «Before»: the old home ---------- */
export function AiBefore({ lang, n }: { lang: Locale; n: number }) {
  const B = A.before;
  return (
    <section className="x-sec xo-sec x-rv" id="c-x2">
      <div className="x-head">
        <Pill k="search" n={n}>
          {t(B.pill, lang)}
        </Pill>
        <h2>{bh(t(B.title, lang))}</h2>
      </div>
      <div className="xo-olds">
        {B.shots.map((x) => (
          <figure key={x.title.en}>
            <div className="xo-ph">
              <Image src={x.src} alt={t(B.altPrefix, lang) + t(x.title, lang)} sizes="(max-width: 768px) 46vw, 340px" quality={90} />
            </div>
            <figcaption>{t(x.title, lang)}</figcaption>
          </figure>
        ))}
      </div>
      <div className="xo-old">
        <ol className="xo-pr">
          {tv(B.problems, lang).map(([h, d], i) => (
            <li key={h}>
              <em>0{i + 1}</em>
              <div>
                <b>{h}</b>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="xo-web">
        <div className="xo-wt">
          <small>{t(B.web.kicker, lang)}</small>
          <h3>{t(B.web.title, lang)}</h3>
          <p>{t(B.web.text, lang)}</p>
        </div>
        <figure className="xo-br">
          <i />
          <i />
          <i />
          <Image src={B.web.src} alt={t(B.web.alt, lang)} sizes="(max-width: 1024px) 92vw, 760px" quality={90} />
        </figure>
      </div>
    </section>
  );
}

/* ---------- «Concept»: onboarding ---------- */
export function AiConcept({ lang, n }: { lang: Locale; n: number }) {
  const C = A.concept;
  const flow = tv(C.flow, lang);
  const [first, ...rest] = flow;
  const caption = (i: number, title: string, text: string) => (
    <figcaption>
      <em>0{i + 1}</em>
      <b>{title}</b>
      <span>{text}</span>
    </figcaption>
  );
  return (
    <section className="x-sec xo-sec x-rv" id="c-x3">
      <div className="x-head">
        <Pill k="spark" n={n}>
          {t(C.pill, lang)}
        </Pill>
        <h2>{bh(t(C.title, lang))}</h2>
        <p className="xo-badge">
          <i />
          {t(C.badge, lang)}
        </p>
        <p className="x-lead">{t(C.lead, lang)}</p>
      </div>
      <ul className="xo-pp">
        {tv(C.principles, lang).map(([h, d]) => (
          <li key={h}>
            <b>{h}</b>
            <span>{d}</span>
          </li>
        ))}
      </ul>
      <div className="xo-row">
        <h3>{t(C.flowTitle, lang)}</h3>
        <div className="xo-strip">
          <figure>
            <div className="xo-sp">
              <div className="xo-anim" role="img" aria-label={first[1]}>
                <i className="xa-dark" />
                <Image className="xa-fin" src={C.images[first[0]]} alt="" sizes="200px" quality={90} />
                <svg className="xa-star" viewBox="0 0 24 24" aria-hidden="true">
                  <defs>
                    <radialGradient id="xaG" cx=".4" cy=".35" r=".7">
                      <stop offset="0" stopColor="#FFFFFF" />
                      <stop offset=".45" stopColor="#BFD8FF" />
                      <stop offset="1" stopColor="#6E9BFF" />
                    </radialGradient>
                  </defs>
                  <path
                    fill="url(#xaG)"
                    d="M12.44 2.83L14.29 8.83Q14.50 9.50 15.17 9.71L21.17 11.56Q22.60 12.00 21.17 12.44L15.17 14.29Q14.50 14.50 14.29 15.17L12.44 21.17Q12.00 22.60 11.56 21.17L9.71 15.17Q9.50 14.50 8.83 14.29L2.83 12.44Q1.40 12.00 2.83 11.56L8.83 9.71Q9.50 9.50 9.71 8.83L11.56 2.83Q12.00 1.40 12.44 2.83Z"
                  />
                </svg>
              </div>
            </div>
            {caption(0, first[1], first[2])}
          </figure>
          {rest.map(([k, h, d], i) => (
            <figure key={k}>
              <div className="xo-sp">
                <Image src={C.images[k]} alt={h} sizes="200px" quality={90} />
              </div>
              {caption(i + 1, h, d)}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- timeline (calendar year view) ---------- */
export function AiTimeline({ lang, n }: { lang: Locale; n: number }) {
  const tl = pg.timeline;
  const T = A.timeline;
  const G: { y: string; e: { m: string; x: string; last: boolean }[] }[] = [];
  tl.items.forEach((e, i) => {
    const d = t(e.date, lang), y = (d.match(/\d{4}/) || [""])[0];
    let g = G.find((q) => q.y === y);
    if (!g) G.push((g = { y, e: [] }));
    g.e.push({ m: d.replace(y, "").trim(), x: t(e.text, lang), last: i === tl.items.length - 1 });
  });
  const chev = (d: string) => (
    <u>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d={d} />
      </svg>
    </u>
  );
  return (
    <section className="x-sec x-rv" id="c-x5">
      <div className="x-head">
        <Pill k="cal" n={n}>
          {t(tl.nav, lang)}
        </Pill>
        <h2>{bh(t(tl.title, lang))}</h2>
      </div>
      <div className="xcal-bar">
        <em>{t(T.today, lang)}</em>
        <div className="xcal-nav">
          {chev("M15 6l-6 6 6 6")}
          {chev("M9 6l6 6-6 6")}
        </div>
        <b className="xcal-t">{t(T.range, lang)}</b>
        <div className="xcal-v">
          {tv(T.views, lang).map((x, i) => (
            <span key={x} className={i === 3 ? "on" : ""}>
              {x}
            </span>
          ))}
        </div>
      </div>
      <div className="x-yr">
        {G.map((g, gi) => (
          <div className={gi === G.length - 1 ? "x-yr-c cur" : "x-yr-c"} key={g.y}>
            <b className="x-yr-y">{g.y}</b>
            {g.e.map((e) => (
              <div className={e.last ? "x-yr-e now" : "x-yr-e"} key={e.m + e.x}>
                <small>{e.m}</small>
                <span>{e.x}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- results ---------- */
export function AiResults({ lang, n }: { lang: Locale; n: number }) {
  const res = pg.results;
  return (
    <section className="x-sec x-res x-rv" id="c-x7">
      <div className="x-head">
        <Pill k="chart" n={n}>
          {lang === "ru" ? "Результаты" : "Results"}
        </Pill>
        <h2>{bh(t(pg.resultsBig, lang))}</h2>
      </div>
      <div className="xr-v on go-host">
        <div className="xr2">
          <div className="xr2-top">
            <div className="xr2-l">
              <b>82%</b>
              <span>{t(A.results.shared, lang)}</span>
            </div>
            <div className="xr2-bar">
              <i />
            </div>
            <div className="xr2-r">
              <b>18%</b>
              <span>{t(A.results.picked, lang)}</span>
            </div>
          </div>
          <div className="xr2-row">
            {res.slice(0, 6).map((r) => {
              const p = (String(r.value).match(/^(\d+)%$/) || [])[1];
              return (
                <div key={r.value + r.label.en}>
                  <b>{r.value}</b>
                  {p ? <u style={{ "--p": `${p}%` } as CSSProperties} /> : <u className="nb" />}
                  <span>{t(r.label, lang)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <p className="x-src">{t(pg.resultsSrc, lang)}</p>
    </section>
  );
}

/* ---------- integrations marquee ---------- */
const lgc = (k: keyof typeof LGC) => (
  <i className="x-mq-ic logo">
    <svg width="20" height="20" viewBox={`0 0 ${LGC[k][0]} ${LGC[k][1]}`} dangerouslySetInnerHTML={{ __html: LGC[k][2] }} />
  </i>
);
const sil = (k: keyof typeof SIL) => (
  <i className="x-mq-ic logo">
    <svg width="20" height="20" viewBox="0 0 24 24" fill={`#${SIL[k][0]}`}>
      <path d={SIL[k][1]} />
    </svg>
  </i>
);
const tileIc = (bg: string, fg: string, inner: ReactNode) => (
  <i className="x-mq-ic" style={{ "--bg": bg, "--fg": fg } as CSSProperties}>
    {inner}
  </i>
);
const MONO: Record<string, [string, string, string]> = {
  jira: ["#E9F0FD", "#1F5FD0", "J"],
  confluence: ["#E9F0FD", "#1F5FD0", "C"],
  "битрикс24": ["#E6F5FC", "#1A8BC7", "Б24"],
  bitrix24: ["#E6F5FC", "#1A8BC7", "B24"],
  hubspot: ["#FFEDE6", "#E2552B", "H"],
};
/** Icon for an integration name (original MQI()). */
function mqIcon(a: string): ReactNode {
  const L = a.toLowerCase();
  if (/jira/.test(L)) return lgc("jira");
  if (/confluence/.test(L)) return lgc("confluence");
  if (/hubspot/.test(L)) return sil("hubspot");
  if (/meet/.test(L)) return lgc("google-meet");
  if (/табл|sheets/.test(L)) return sil("sheets");
  if (/задач|tasks/.test(L)) return tileIc("#FFF6DA", "#8A6400", <Ix name="TaskSquare" size={16} />);
  if (/встреч|meetings &/.test(L)) return tileIc("#E7F0FD", "#2F74D0", <Ix name="Calendar" size={16} />);
  if (/замет|notes/.test(L)) return tileIc("#E3F5EC", "#1B7A4E", <Ix name="Note" size={16} />);
  if (/файл|files in/.test(L)) return tileIc("#FFEDE3", "#C2541B", <Ix name="DocumentUpload" size={16} />);
  if (/gmail/.test(L))
    return (
      <i className="x-mq-ic img">
        <Image src={img_gmail} alt="" sizes="22px" />
      </i>
    );
  if (/api/.test(L))
    return tileIc(
      "#0E1420",
      "#fff",
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
      </svg>,
    );
  const k = Object.keys(MONO).find((x) => L.includes(x));
  return k ? tileIc(MONO[k][0], MONO[k][1], <b>{MONO[k][2]}</b>) : tileIc("#EEF1F5", "#4A5566", <Ix name="Category" size={16} />);
}

export function AiMarquee({ lang }: { lang: Locale }) {
  const M = A.marquee;
  const short = tv(M.short, lang);
  const items = pg.integrations.items
    .filter((it) => !/Sheets|Gmail/.test(t(it.t, lang)))
    .map((it) => [t(it.t, lang), t(it.d, lang)] as [string, string])
    .concat(tv(M.extra, lang));
  const row = (copy: number) =>
    items.map(([a, b0]) => (
      <span className="x-mq-i" key={`${copy}-${a}`}>
        {mqIcon(a)}
        <span className="x-mq-tx">
          <b>{a}</b>
          <small>{short[a] || b0}</small>
        </span>
      </span>
    ));
  return (
    <section className="x-works x-rv">
      <p>{t(M.title, lang)}</p>
      <div className="x-mq">
        <div className="x-mq-t">
          {row(0)}
          {row(1)}
        </div>
      </div>
    </section>
  );
}

/* ---------- router ---------- */
const ROUTER_UI = {
  ru: { chat: "чат", done: "Готово", ask: "Спросить Darvis", picking: "Выбираю агента", sec: "с" },
  en: { chat: "chat", done: "Done", ask: "Ask Darvis", picking: "Picking an agent", sec: "s" },
};

export function AiRouter({ lang, n }: { lang: Locale; n: number }) {
  const R = A.router;
  return (
    <section className="x-sec x-rt2 x-rv" id="c-x11">
      <RouterPhone examples={tv(R.examples, lang)} names={pg.agents.items.map((a) => t(a.name, lang))} labels={ROUTER_UI[lang]} />
      <div className="x-copy">
        <Pill k="route" n={n}>
          {t(R.pill, lang)}
        </Pill>
        <h2>{bh(t(R.title, lang))}</h2>
        <p>{t(R.text, lang)}</p>
        <div className="xrt-m">
          {tv(R.stats, lang).map(([v, l]) => (
            <div key={v}>
              <b>{v}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- economics ---------- */
const ECON_UI = {
  ru: { std: "обычный", big: "крупный", flow: ["ответ", "цена", "списание"], h: "ч" },
  en: { std: "standard", big: "largest", flow: ["answer", "price", "charge"], h: "h" },
};

function econVisual(k: number, lang: Locale): ReactNode {
  const u = ECON_UI[lang];
  const bar = (p: string, w: number, cls?: string) => (
    <span className={cls} key={p}>
      <i style={{ "--w": `${w}%` } as CSSProperties} />
      <em>{p}</em>
    </span>
  );
  switch (k) {
    case 0:
      return <div className="xe4-b">{([["Free", 1], ["Basic", 50], ["Pro", 150]] as const).map(([p, v]) => bar(p, Math.max(2, (v / 150) * 100)))}</div>;
    case 1:
      return (
        <div className="xe4-b">
          {bar(u.std, 100, "")}
          {bar(u.big, 64, "ok")}
        </div>
      );
    case 2:
      return (
        <div className="xe4-f">
          {u.flow.map((x, i) => (
            <Fragment key={x}>
              {i ? <i /> : null}
              <span style={{ "--k": i } as CSSProperties}>{x}</span>
            </Fragment>
          ))}
        </div>
      );
    case 3:
      return (
        <div className="xe4-r">
          <svg viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="16" className="tr" />
            <circle cx="20" cy="20" r="16" className="vl" pathLength={100} />
          </svg>
          <span>1 {u.h}</span>
        </div>
      );
    default:
      return (
        <div className="xe4-b">
          {bar("API", Math.max(2, 1.4), "ok")}
          {bar("GPU", 100, "hot")}
        </div>
      );
  }
}

export function AiEcon({ lang, n }: { lang: Locale; n: number }) {
  const ec = pg.econ;
  const Q = tv(A.econ.questions, lang), ECR = tv(A.econ.rows, lang);
  return (
    <section className="x-sec x-eco x-rv" id="c-x12">
      <div className="x-head x-bh">
        <Pill k="coin" n={n}>
          {t(ec.nav, lang)}
        </Pill>
        <h2>{bh(t(ec.title, lang))}</h2>
        <div className="x-bh-r">
          <p className="x-lead">{md(t(ec.lead, lang))}</p>
        </div>
      </div>
      <div className="xe4">
        {[0, 1, 2, 3, 4].map((k) => (
          <div className="xe4-row" style={{ "--n": k } as CSSProperties} key={k}>
            <p className="xe4-q">{Q[k]}</p>
            <b className="xe4-v">{ECR[k][1]}</b>
            <div className="xe4-a">
              <span>{ECR[k][2]}</span>
              <strong>{ECR[k][3]}</strong>
            </div>
            <div className="xe4-mv">{econVisual(k, lang)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- takeaway ---------- */
export function AiTake({ lang, n }: { lang: Locale; n: number }) {
  const T = A.take;
  return (
    <section className="x-sec x-take3 x-rv" id="c-x13">
      <div className="x-head">
        <Pill k="spark" n={n}>
          {t(T.pill, lang)}
        </Pill>
        <h2>{bh(t(T.title, lang))}</h2>
      </div>
      <ol className="xt3-pr">
        {tv(T.principles, lang).map(([h, d], i) => (
          <li key={h}>
            <em>0{i + 1}</em>
            <b>{h}</b>
            <p>{d}</p>
          </li>
        ))}
      </ol>
      <p className="xt3-next">
        <i />
        {t(T.next, lang)}
      </p>
    </section>
  );
}
