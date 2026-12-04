import Image from "next/image";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import type { CaseMedia, CaseShowcase } from "@/types/case";
import { vars } from "./style";
import { fn } from "./text";

/*
  Case media (original mediaInner / mediaHTML / showHTML).
  Videos play only while visible (case-video engine); `.mf.zoom .mbody` opens the lightbox.
*/

const isVideo = (src: unknown): src is string => typeof src === "string" && /\.(mp4|webm)(\?|$)/i.test(src);

export function MediaInner({ m, lang }: { m: CaseMedia; lang: Locale }) {
  if (isVideo(m.src))
    return <video src={m.src} poster={m.poster} muted loop playsInline preload="metadata" data-auto="" />;
  if (m.src)
    return <Image src={m.src} alt={t(m.hint, lang) || t(m.caption, lang)} sizes="(max-width: 1100px) 100vw, 1100px" quality={90} />;
  const proto = m.type === "proto";
  return (
    <div className={`ph${m.kind === "phone" ? " phm" : ""}`}>
      <div className="phsk">
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="phl">
        {proto ? <em>▶</em> : <em>◻</em>}
        {proto ? ui[lang].phProto : ui[lang].phShot}
        {m.hint ? ` · ${t(m.hint, lang)}` : ""}
      </span>
    </div>
  );
}

export function MediaFigure({ m, lang }: { m: CaseMedia; lang: Locale }) {
  const kind = m.kind || "web";
  return (
    <figure className={`mf ${kind}${m.src ? " zoom" : ""}`}>
      <div className="mframe">
        {kind === "web" ? (
          <div className="mbar">
            <i />
            <i />
            <i />
            <span />
          </div>
        ) : kind === "phone" ? (
          <div className="misland" />
        ) : null}
        <div className="mbody">
          <MediaInner m={m} lang={lang} />
        </div>
      </div>
      {m.caption ? <figcaption>{fn(t(m.caption, lang))}</figcaption> : null}
    </figure>
  );
}

/** Gradient custom properties of a case (`--g1/--g2/--g3`). */
export function gradVars(grad: readonly string[] | undefined) {
  const g = grad || ["#CFE1FC", "#E4EEFD", "#F3F7FE"];
  return vars({ "--g1": g[0], "--g2": g[1], "--g3": g[2] || g[1] });
}

interface ShowProps {
  sh: CaseShowcase;
  lang: Locale;
  grad: readonly string[];
  /** Hero variant: no heading (`.bare`). */
  bare?: boolean;
  id?: string;
}

/** Showcase section (original showHTML / the showcase loop). */
export function ShowSection({ sh, lang, grad, bare, id }: ShowProps) {
  const layout = sh.layout || "web";
  const dark = layout === "phones";
  const cls = `lshow lx ${layout}${dark ? " dark" : ""}${!bare && sh.cls ? " " + sh.cls : ""}${bare ? " bare" : ""} reveal`;
  return (
    <section className={cls} id={id} style={gradVars(grad)}>
      {bare ? null : (
        <div className="lshowhead">
          <span>{t(sh.label, lang) || ui[lang].showLbl}</span>
          <h3>{t(sh.title, lang)}</h3>
          {sh.text ? <p>{fn(t(sh.text, lang))}</p> : null}
        </div>
      )}
      <div className="lshowitems">
        {sh.items.map((m, i) => (
          <MediaFigure key={i} m={m} lang={lang} />
        ))}
      </div>
    </section>
  );
}

/** Mid-page showcase with a two-tone title (`a|b` → `a<em class="ms-g">b</em>`). */
export function MidShow({ sh, lang, grad }: { sh: CaseShowcase; lang: Locale; grad: readonly string[] }) {
  return (
    <section className={`lshow lx ${sh.layout || "web"} midshow reveal`} style={gradVars(grad)}>
      <div className="lshowhead">
        <span>{t(sh.label, lang)}</span>
        <h3>
          {t(sh.title, lang)
            .split("|")
            .map((x, i) => (i ? <em key={i} className="ms-g">{x}</em> : x))}
        </h3>
      </div>
      <div className="lshowitems">
        {sh.items.map((m, i) => (
          <MediaFigure key={i} m={m} lang={lang} />
        ))}
      </div>
    </section>
  );
}
