import { Ix } from "@/components/ui/iconsax";
import { PaMount } from "@/components/pa-chat/pa-mount";
import { PaPhone } from "@/components/pa-chat/pa-phone";
import { paPmtItems } from "@/lib/pa/scripts";
import { t, tv, type Locale } from "@/lib/i18n";
import { bh, md } from "@/lib/rich-text";
import type { CasePmt } from "@/types/case";
import { vars } from "../style";
import { words } from "../text";

/* PMT agent: scene texts left, the live project-agent chat (PA engine) in the phone, agent rules right. */
export function PmtSection({ m, lang }: { m: CasePmt; lang: Locale }) {
  const ru = lang === "ru";
  return (
    <section className="lsec lx pmx reveal" id="c-pmt">
      <div className="pmx-hd">
        <div>
          <span className="pm-k">{t(m.kicker, lang)}</span>
          <h2 className="bh">{bh(t(m.title, lang))}</h2>
        </div>
        <p className="pmx-lead">{md(t(m.lead, lang))}</p>
      </div>
      <PaMount kind="pmt" className="pa-pmt pmx-stage">
        <div className="pmx-s3">
          <div className="pmx-l">
            {m.scenes.map((x, i) => (
              <div key={i} className={`pmx-tx${i ? "" : " pa-son"}`} data-a={i}>
                <small>
                  0{i + 1} · {t(x.n, lang)}
                </small>
                <h3>{words(t(x.h, lang))}</h3>
                <p>{t(x.t, lang)}</p>
              </div>
            ))}
          </div>
          <div className="pa-ph">
            <PaPhone width={340} items={paPmtItems(ru)} title={t(m.agent, lang)} sub="" ru={ru} className="pa-big pa-dark" />
          </div>
          <div className="pmx-r">
            {m.scenes.map((x, i) => (
              <div key={i} className={`pmx-tx${i ? "" : " pa-son"}`} data-a={i}>
                <small>{t(m.ruleLabel, lang)}</small>
                <p className="pmx-rule">{t(x.rule, lang)}</p>
                {x.pts ? (
                  <ul>
                    {tv(x.pts, lang).map((p, j) => (
                      <li key={j} style={vars({ "--w": j })}>
                        <Ix name="TickCircle" size={16} />
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </PaMount>
      <div className="pmx-rv">
        <div className="pmx-rvn">
          <b>{t(m.review.n, lang)}</b>
          <span>{t(m.review.h, lang)}</span>
        </div>
        <div className="pmx-rvc">
          {m.review.cats.map((x, i) => (
            <div key={i}>
              <em>0{i + 1}</em>
              <b>{t(x.h, lang)}</b>
              <p>{t(x.d, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
