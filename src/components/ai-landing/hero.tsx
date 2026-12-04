import Image from "next/image";
import { aiProject } from "@/content/projects/ai";
import { aiLanding } from "@/content/projects/ai-landing";
import { t, type Locale } from "@/lib/i18n";
import { accent } from "@/lib/rich-text";
import img_orb from "@/assets/brand/darvis-orb.png";
import img_home_brief from "@/assets/brand/home-brief.jpg";

/*
  Hero (`.x-hero`): headline, meta and the Darvis phone. The phone is the static
  state of the original mountDv() screen (its chat loop never ran), covered by
  the home-brief screenshot. The two canvases (tunnel rays) and `.x-fly`
  (requests in → results out) are animated by lib/engines/ai-hero.ts.
*/

const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function AiHero({ lang }: { lang: Locale }) {
  const pg = aiProject.page;
  const H = aiLanding.hero;
  return (
    <header className="x-hero" data-bg="pr">
      <div className="x-sky" aria-hidden="true" />
      <canvas className="x-streams" aria-hidden="true" />
      <canvas className="x-threads" aria-hidden="true" />
      <div className="x-fly" aria-hidden="true" />
      <div className="x-hin">
        <h1>{accent(t(pg.headline, lang), "em")}</h1>
        <p className="x-sub">{t(pg.stand, lang)}</p>
        <dl className="x-meta">
          {pg.meta
            .filter((m) => !/Язык|Language/i.test(t(m.k, lang)))
            .map((m) => (
              <div key={m.k.en}>
                <dt>{t(m.k, lang)}</dt>
                <dd>{t(m.v, lang)}</dd>
              </div>
            ))}
        </dl>
      </div>
      <div className="x-stage">
        <div className="x-horizon" aria-hidden="true" />
        <div className="fv x-phone">
          <div className="fv-now">
            <div className="fv-ui fx-now fx-ph dv-on">
              <div className="ph-dev">
                <div className="ph-vp">
                  <div className="dv">
                    <div className="dv-mesh" />
                    <div className="dv-nav">
                      <span className="dv-cbn">
                        <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true">
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                      </span>
                      <span className="dv-cap">
                        <b className="dv-ttl">{t(H.chat, lang)}</b>
                        <small className="dv-sub">{t(H.general, lang)}</small>
                      </span>
                      <span className="dv-cbn">
                        <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth="2.4" aria-hidden="true">
                          <circle cx="5" cy="12" r="1.2" />
                          <circle cx="12" cy="12" r="1.2" />
                          <circle cx="19" cy="12" r="1.2" />
                        </svg>
                      </span>
                      <span className="dv-hbtns">
                        <span className="dv-cbn">
                          <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth="2">
                            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                            <path d="M3 3v5h5M12 7v5l3 2" />
                          </svg>
                        </span>
                        <span className="dv-cbn">
                          <svg width="19" height="19" viewBox="0 0 24 24" {...stroke} strokeWidth="2">
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                    <div className="dv-body">
                      <div className="dv-home">
                        <div className="dv-ag">
                          <b>Darvis</b>
                          <small>
                            <i />
                            {t(H.general, lang)}
                          </small>
                        </div>
                        <div className="dv-car">
                          <span className="dv-add">
                            <svg width="26" height="26" viewBox="0 0 24 24" {...stroke} strokeWidth="1.6">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                          </span>
                          <span className="dv-orb main">
                            <Image src={img_orb} alt="" sizes="240px" />
                          </span>
                          <span className="dv-orb peek">
                            <Image src={img_orb} alt="" sizes="150px" />
                          </span>
                        </div>
                        <div className="dv-dots">
                          <i className="on" />
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                        <h4 className="dv-hello">
                          {t(H.hello, lang)}
                          <br />
                          {t(H.helloAsk, lang)}
                        </h4>
                        <span className="dv-day">
                          <i />
                          {t(H.day, lang)}
                        </span>
                      </div>
                      <div className="dv-log" />
                    </div>
                    <div className="dv-bar">
                      <div className="dv-in">
                        <span className="dv-ph">{t(H.placeholder, lang)}</span>
                        <span className="dv-t" />
                      </div>
                      <div className="dv-tools">
                        <span className="dv-tb">
                          <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </span>
                        <span className="dv-sp" />
                        <span className="dv-tb">
                          <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true">
                            <rect x="9" y="2" width="6" height="12" rx="3" />
                            <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4" />
                          </svg>
                        </span>
                        <span className="dv-send">
                          <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth="2.4" aria-hidden="true">
                            <path d="m5 12 7-7 7 7M12 19V5" />
                          </svg>
                          <i />
                        </span>
                      </div>
                    </div>
                  </div>
                  <Image className="x-dk" src={img_home_brief} alt="" sizes="(max-width: 600px) 80vw, 360px" quality={90} priority />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="x-bgfx" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </header>
  );
}
