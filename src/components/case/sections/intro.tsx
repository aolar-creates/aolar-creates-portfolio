import { Fragment } from "react";
import Image from "next/image";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { bh, sel } from "@/lib/rich-text";
import type { CasePage, CaseUsers } from "@/types/case";
import img_darlean from "@/assets/brand/darlean.png";
import img_darlean_dark from "@/assets/brand/darlean-dark.png";
import { Illustration } from "../illustrations";
import { vars } from "../style";
import { fn, revealWords, selMd } from "../text";

/* 1. «Why»: product + module, big text revealed word by word (or big lines with the logo). */
export function WhySection({ pg, lang }: { pg: CasePage; lang: Locale }) {
  const s0 = pg.sections[0];
  return (
    <section className="lsec lx reveal" id="c-why">
      <p className="kq">{sel(ui[lang].kWhy)}</p>
      {s0.line ? (
        s0.line.map((ln, li) => <p key={li} className={`wln${li ? " wln2" : ""}`}>{lineText(t(ln, lang))}</p>)
      ) : s0.parts ? (
        <div className="wparts">
          {s0.parts.map((pt, i) => (
            <div key={i} className="wpart">
              <div className="wk">
                <span>{t(pt.k, lang)}</span>
                {pt.logo ? (
                  <>
                    <Image className="wlogo lt" src={pt.logo} alt={t(pt.name, lang)} />
                    {pt.logoDark ? <Image className="wlogo dk" src={pt.logoDark} alt="" /> : null}
                  </>
                ) : (
                  <b>{t(pt.name, lang)}</b>
                )}
              </div>
              <p className="rtext" data-reveal="">
                {revealWords(t(pt.t, lang))}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="rtext" data-reveal="">
          {revealWords(t(s0.text, lang).replace(/\s*(\[\d+\])+/g, ""))}
        </p>
      )}
    </section>
  );
}

/** `{logo}` → product logo, `**x**` → highlighted module name. */
function lineText(s: string) {
  return s.split(/(\{logo\}|\*\*.+?\*\*)/).map((part, i) =>
    part === "{logo}" ? (
      <span key={i} className="wln-l">
        <Image className="wlogo lt" src={img_darlean} alt="Darlean" />
        <Image className="wlogo dk" src={img_darlean_dark} alt="" />
      </span>
    ) : part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <span key={i} className="wln-m">
        {part.slice(2, -2)}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/* Paper sheets flying over the «start» section (docs): y%, width, duration, delay, rotation. */
const PAPER = [
  [8, 64, 4.6, 0, -18],
  [22, 46, 3.9, 0.25, 24],
  [38, 78, 5.2, 0.1, -8],
  [54, 52, 4.2, 0.55, 32],
  [70, 70, 5, 0.35, -26],
  [14, 38, 3.6, 0.8, 12],
  [46, 58, 4.4, 0.95, -34],
  [82, 44, 3.8, 0.6, 20],
  [30, 34, 3.4, 1.2, -14],
  [62, 62, 4.8, 1.1, 28],
  [90, 40, 4, 1.4, -20],
];

/* 2. «Start»: the problem — duo statement, Q&A with an illustration, or three pains. */
export function StartSection({ pg, lang }: { pg: CasePage; lang: Locale }) {
  const s1 = pg.sections[1];
  const duo = s1.duo;
  return (
    <section className={`lsec lx${pg.paper ? " pfsec" : ""} reveal`} id="c-start">
      {pg.paper ? (
        <div className="paperfly" aria-hidden="true">
          {PAPER.map(([y, w, d, dl, r], k) => (
            <i key={k} style={vars({ "--y": `${y}%`, "--w": `${w}px`, "--d": `${d}s`, "--dl": `${dl}s`, "--r": `${r}deg`, "--k": k % 3 })} />
          ))}
        </div>
      ) : null}
      {s1.qa ? null : <h2 className="bh">{bh(t(s1.title, lang))}</h2>}
      {s1.pains ? (
        <>
          <div className="pn">
            {s1.pains.map((x, k) => (
              <div key={k} className="pn-c" style={vars({ "--k": k })}>
                <div className={`pn-v pv-${x.v}`} aria-hidden="true">
                  <Illustration set="pain" name={x.v} lang={lang} />
                </div>
                <i>0{k + 1}</i>
                <h3>{t(x.h, lang)}</h3>
                <p>{t(x.d, lang)}</p>
              </div>
            ))}
          </div>
          {duo ? (
            <div className="pn-a">
              <i>↳</i>
              <p>{selMd(t(duo[1], lang))}</p>
            </div>
          ) : null}
        </>
      ) : s1.qa && duo ? (
        <div className="qa-g">
          <div className="qa-t">
            <p className="qa-q">«{selMd(t(duo[0], lang))}»</p>
            <div className="qa-a">
              <i>↳</i>
              <p>{selMd(t(duo[1], lang))}</p>
            </div>
          </div>
          <div className="qa-ill">
            <Illustration set="decision" name={s1.qa} lang={lang} />
          </div>
        </div>
      ) : duo ? (
        <div className="duo mag">
          {duo.map((d, k) => (
            <p key={k} className={k ? "duo-r" : "duo-l"}>
              {selMd(t(d, lang))}
            </p>
          ))}
        </div>
      ) : (
        <PlainDuo text={t(s1.text, lang)} />
      )}
    </section>
  );
}

function PlainDuo({ text }: { text: string }) {
  const s = text.replace(/\s*(\[\d+\])+/g, "");
  const cut = s.indexOf(". ") + 1;
  return (
    <div className="duo">
      <p className="duo-l">{s.slice(0, cut)}</p>
      <p className="duo-r">{sel(s.slice(cut).trim())}</p>
    </div>
  );
}

/* 3. Audiences: optional numbered chain + bento cards with animated mini scenes. */
export function UsersSection({ users, lang }: { users: CaseUsers; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-users">
      <h2 className="bh">{users.h ? bh(t(users.h, lang)) : ui[lang].whoTitle}</h2>
      {users.chain ? (
        <div className="uchain">
          <s aria-hidden="true" />
          {users.items.map((u, i) => (
            <span key={i} style={vars({ "--i": i })}>
              <i>{i + 1}</i>
              <b>{t(u.t, lang)}</b>
            </span>
          ))}
        </div>
      ) : null}
      <div className="ubento">
        {users.items.map((u, i) => (
          <article key={i} className="ucard" style={vars({ "--d": `${i * 90}ms` })}>
            <div className="uill">
              <Illustration set="audience" name={u.ill} lang={lang} />
            </div>
            <div className="utx">
              <b>{t(u.t, lang)}</b>
              <p>{fn(t(u.d, lang))}</p>
            </div>
          </article>
        ))}
      </div>
      {users.note ? <p className="jnote">{fn(t(users.note, lang))}</p> : null}
    </section>
  );
}
