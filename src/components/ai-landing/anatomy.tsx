import { aiLanding } from "@/content/projects/ai-landing";
import { Ix } from "@/components/ui/iconsax";
import { t, tv, type Locale } from "@/lib/i18n";
import type { AnatomyCallout } from "@/types/ai-landing";
import type { CSSProperties } from "react";
import { Pill } from "./parts";

/*
  «Anatomy of the home» (`.x-built`): the prototype video in the middle, numbered
  callouts on both sides. lib/engines/ai-anatomy.ts syncs the callouts with the
  video time, draws the connector lines and seeks on click.
*/

const mm = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

function Callout({ x, i }: { x: AnatomyCallout; i: number }) {
  const [time, , px, py, title, text, sub] = x;
  return (
    <button type="button" className="an-c" data-i={i} data-t={time} data-x={px} data-y={py}>
      <span className="an-n">
        <em>{String(i + 1).padStart(2, "0")}</em>
        <i>{mm(time)}</i>
      </span>
      <b>{title}</b>
      <p>{text}</p>
      {sub ? (
        <ol className="an-ul">
          {sub.map(([y, h, d], j) => (
            <li data-y={y} style={{ "--j": j } as CSSProperties} key={h + j}>
              <em>{j + 1}</em>
              <span>
                <b>{h}</b> — {d}
              </span>
            </li>
          ))}
        </ol>
      ) : null}
    </button>
  );
}

export function AiAnatomy({ lang, n }: { lang: Locale; n: number }) {
  const A = aiLanding.anatomy;
  const AN = tv(A.callouts, lang);
  const col = (side: "l" | "r") =>
    AN.map((x, i) => [x, i] as const)
      .filter(([x]) => x[1] === side)
      .map(([x, i]) => <Callout x={x} i={i} key={i} />);
  return (
    <section className="x-sec x-built x-rv" id="c-x4">
      <div className="x-head x-bh">
        <Pill k="spark" n={n}>
          {t(A.pill, lang)}
        </Pill>
        <h2>{t(A.title, lang)}</h2>
        <div className="x-bh-r">
          <p className="x-lead">{t(A.lead, lang)}</p>
        </div>
      </div>
      <div className="an" data-n={AN.length}>
        <div className="an-pin">
          <div className="an-st">
            <svg className="an-svg" aria-hidden="true" />
            <div className="an-col l">{col("l")}</div>
            <div className="an-ph">
              <i className="an-is" />
              <video poster="/media/ai/cl/v-anat.jpg" muted loop playsInline preload="metadata" aria-label={t(A.videoLabel, lang)}>
                <source src="/media/ai/cl/v-anat.webm" type="video/webm" />
                <source src="/media/ai/cl/v-anat.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="an-col r">{col("r")}</div>
          </div>
        </div>
      </div>
      <div className="x-bento x-bento-ux">
        <article className="x-bx src x-ux">
          <div className="xq-wrap">
            <div className="xq-v on">
              <figure className="xq xq7">
                <blockquote>
                  {t(A.quote.before, lang)}
                  <mark>{t(A.quote.mark, lang)}</mark>
                  {t(A.quote.after, lang)}
                </blockquote>
                <figcaption>
                  <b aria-hidden="true">
                    <Ix name="Profile2User" size={14} />
                  </b>
                  {t(A.quote.caption, lang)}
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="x-ux-h">
            <small>{t(A.uxKicker, lang)}</small>
            <b>{t(A.uxTitle, lang)}</b>
          </div>
          <ol className="x-ux-l">
            {tv(A.uxList, lang).map(([h, d], i) => (
              <li key={h}>
                <em>0{i + 1}</em>
                <b>{h}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
