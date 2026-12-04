import Image, { type StaticImageData } from "next/image";
import { t, tv, type Locale } from "@/lib/i18n";
import { bh } from "@/lib/rich-text";
import type { CaseAi, CaseMobile } from "@/types/case";
import img_list from "@/assets/cases/docs/m/list.webp";
import img_menu from "@/assets/cases/docs/m/menu.webp";
import img_upload from "@/assets/cases/docs/m/upload.webp";
import img_create from "@/assets/cases/docs/m/create.webp";
import img_sendhow from "@/assets/cases/docs/m/sendhow.webp";
import img_route from "@/assets/cases/docs/m/route.webp";
import img_routesheet from "@/assets/cases/docs/m/routesheet.webp";
import img_tosign from "@/assets/cases/docs/m/tosign.webp";
import img_signtype from "@/assets/cases/docs/m/signtype.webp";
import img_signed from "@/assets/cases/docs/m/signed.webp";
import { words } from "../text";

/* AI agent (docs): why it was needed (sentence with the three numbers + three columns), then the film. */
export function AiSection({ ai, lang }: { ai: CaseAi; lang: Locale }) {
  const w = ai.why;
  const s = w ? tv(w.sentence, lang) : null;
  return (
    <section className="lsec lx reveal" id="c-ai">
      {w && s ? (
        <>
          <div className="pqv">
            <div className="pq pq11">
              <p className="pq11-m">
                {s[0]}
                <b className="m3">{w.total}</b>
                {s[1]}
                <b className="m1">{w.stats[0].v}</b>
                {s[2]}
                <b className="m2">{w.stats[1].v}</b>
                {s[3]}
              </p>
              <div className="pq-cols">
                {w.cols.map((x, n) => (
                  <div key={n}>
                    <em>0{n + 1}</em>
                    <b>{t(x.t, lang)}</b>
                    <p>{t(x.d, lang)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="aiw-next">{t(w.next, lang)}</p>
        </>
      ) : null}
      {ai.film ? (
        <div className="aishot aivid">
          <video src={ai.film.src} poster={ai.film.poster} muted loop playsInline preload="metadata" data-auto="" aria-label={t(ai.film.alt, lang)} />
        </div>
      ) : null}
    </section>
  );
}

/* Phone screens of the scrubbed mobile timeline (three groups, animated by the case-mobile-phone engine). */
type Layer = [cls: string, img?: StaticImageData];
const GROUPS: Layer[][] = [
  [["mfv-l mf-a1", img_list], ["mfv-sc mf-s1"], ["mfv-l mf-a2", img_menu], ["mfv-l mf-a3", img_upload], ["mfv-l mf-a4", img_create], ["mfv-glow"]],
  [["mfv-l mf-b1", img_create], ["mfv-sc mf-s2"], ["mfv-l mf-b2", img_sendhow], ["mfv-l mf-b3", img_route], ["mfv-sc mf-s3"], ["mfv-l mf-b4", img_routesheet]],
  [["mfv-l mf-c1", img_tosign], ["mfv-sc mf-s4"], ["mfv-l mf-c2", img_signtype], ["mfv-l mf-c3", img_signed], ["mfv-ring"]],
];

/* Mobile app (docs): steps left, the phone with the scrubbed screen timeline, «what happens» right. */
export function MobileSection({ m, lang }: { m: CaseMobile; lang: Locale }) {
  return (
    <section className="lsec lx mbsec pmx reveal" id="c-mobile">
      <div className="pmx-hd">
        <div>
          <h2 className="bh">{bh(t(m.title, lang))}</h2>
        </div>
        {m.lead ? <p className="pmx-lead">{t(m.lead, lang)}</p> : null}
      </div>
      <div className="pmx-stage mb mbx" data-i="0">
        <div className="pmx-s3">
          <div className="pmx-l">
            {m.steps.map((x, k) => (
              <div key={k} className={`pmx-tx${k ? "" : " pa-son"}`} data-a={k}>
                <small>
                  0{k + 1} · {t(x.s, lang)}
                </small>
                <h3>{words(t(x.h, lang))}</h3>
              </div>
            ))}
          </div>
          <div className="mb-ph">
            <div className="mb-pf">
              <i className="mb-is" />
              <div className="mb-scr">
                <div className="mb-st">
                  <div className="mb-sb">
                    <b>9:41</b>
                    <i />
                  </div>
                  <div className="mb-sc on mfv" data-mfv="">
                    {GROUPS.map((g, gi) => (
                      <div key={gi} className={`mfv-g mf-g${gi + 1}`}>
                        {g.map(([cls, img]) =>
                          img ? <Image key={cls} className={cls} src={img} alt="" sizes="390px" quality={90} /> : <i key={cls} className={cls} />,
                        )}
                      </div>
                    ))}
                    <span className="mfv-tap">
                      <i />
                      <u />
                    </span>
                    <i className="mfv-home" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pmx-r">
            {m.steps.map((x, k) => (
              <div key={k} className={`pmx-tx${k ? "" : " pa-son"}`} data-a={k}>
                <small>{t(m.ruleLabel, lang)}</small>
                <p className="pmx-rule">{t(x.d, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
