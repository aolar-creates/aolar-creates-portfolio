import { Fragment, type CSSProperties } from "react";
import { PaMount } from "@/components/pa-chat/pa-mount";
import { PaPhone } from "@/components/pa-chat/pa-phone";
import { Ix } from "@/components/ui/iconsax";
import { aiProject } from "@/content/projects/ai";
import { aiLanding } from "@/content/projects/ai-landing";
import { t, tv, type Locale } from "@/lib/i18n";
import { PA_HD, paAgentItems } from "@/lib/pa/scripts";
import { bh } from "@/lib/rich-text";
import { Pill, XTile } from "./parts";

/*
  «Five agents» (`.xv-seg2[data-pa]`, app.js 1527–1531): agent switcher,
  character on the left, the agent's live chat phone in the middle, its area
  and features on the right. Switching and auto-advance: PaMount (seg engine).
*/

const K5 = [0, 1, 2, 3, 4];

/** Trait "Head: tail" → ["Head", "Tail"]. */
const splitTrait = (tr: string): [string, string] => {
  const i = tr.indexOf(":");
  return [i > 0 ? tr.slice(0, i) : tr, i > 0 ? tr.slice(i + 1).trim().replace(/^./, (x) => x.toUpperCase()) : ""];
};

export function AiAgents({ lang, n }: { lang: Locale; n: number }) {
  const A = aiProject.page.agents;
  const ag = A.items;
  const ru = lang === "ru";
  return (
    <section className="x-sec x-rv xv-sec xv-one" id="c-x9">
      <div className="x-head x-bh xc-head">
        <Pill k="users" n={n}>
          {t(A.nav, lang)}
        </Pill>
        <h2>{bh(t(A.title, lang))}</h2>
        <div className="x-bh-r">
          <p className="x-lead">{t(aiLanding.agents.lead, lang)}</p>
        </div>
      </div>
      <PaMount kind="seg" className="xv-seg2" data-pa="">
        <div className="xv-sg">
          {K5.map((k) => (
            <button type="button" data-a={k} key={k}>
              <XTile k={k} z={24} />
              {t(ag[k].name, lang)}
              <i className="xv-sgp" />
            </button>
          ))}
        </div>
        <div className="xv-s3">
          <div className="xv-sl">
            {K5.map((k) => {
              const [h, tl] = splitTrait(t(ag[k].trait, lang));
              return (
                <div className="xv-tx" data-a={k} key={k}>
                  <small>{t(aiLanding.agents.character, lang)}</small>
                  <h3>
                    {(h + ".").split(" ").map((w, i) => (
                      <Fragment key={i}>
                        {i ? " " : null}
                        <span style={{ "--w": i } as CSSProperties}>{w}</span>
                      </Fragment>
                    ))}
                  </h3>
                  <p>{tl}</p>
                  <div className="xv-tone">
                    {tv(ag[k].tone, lang).map((x, i) => (
                      <span style={{ "--w": i } as CSSProperties} key={x}>
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="xv-stk">
            {K5.map((k) => (
              <div data-a={k} key={k}>
                <PaPhone width={320} items={paAgentItems(ru, k)} title={ru ? PA_HD[k][1] : PA_HD[k][2]} sub="" ru={ru} />
              </div>
            ))}
          </div>
          <div className="xv-sr">
            {K5.map((k) => (
              <div className="xv-tx" data-a={k} key={k}>
                <small>{t(ag[k].role, lang)}</small>
                <p className="xv-core">{t(ag[k].core, lang)}</p>
                <ul>
                  {ag[k].feats.map((f, i) => (
                    <li style={{ "--w": i } as CSSProperties} key={f.en}>
                      <Ix name="TickCircle" size={16} />
                      {t(f, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </PaMount>
    </section>
  );
}
