import Link from "next/link";
import type { CSSProperties } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { caseHref, pad, t, type Locale } from "@/lib/i18n";
import { sel } from "@/lib/rich-text";
import type { HomeProject } from "@/types/home";
import { StackDepth } from "./stack-depth";
import { WorkCover } from "./work-cover";

/* Work section (original `renderWork`): sticky stack of case cards. */

export function Work({ lang }: { lang: Locale }) {
  const u = ui[lang];
  const list: HomeProject[] = projects;
  const total = pad(list.length);
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="whead reveal">
        <h2 id="work-title">{u.work}</h2>
        <p>{u.workSub}</p>
      </div>
      <div className="stack">
        {list.map((p, i) => {
          const href = p.page ? caseHref(lang, p.slug) : null;
          return (
            <article key={p.slug} className={`scard${i === 0 ? " main" : ""}`} style={{ "--i": i } as CSSProperties}>
              <div className="stxt">
                <div className="stop">
                  <span>{`${pad(i + 1)} / ${total}`}</span>
                  <span>{`${t(p.type, lang)} · ${p.year}`}</span>
                </div>
                <h3>{href ? <Link href={href}>{t(p.title, lang)}</Link> : t(p.title, lang)}</h3>
                <p>{sel(t(p.text, lang))}</p>
                {p.tags && <div className="tags">{p.tags[lang].join(" · ")}</div>}
                <div className="srow">
                  {href ? (
                    <Link className="go" href={href}>
                      {u.read} <span className="ar">→</span>
                    </Link>
                  ) : (
                    <span className="go soon">{p.status ? t(p.status, lang) : u.soon}</span>
                  )}
                </div>
              </div>
              <WorkCover p={p} />
            </article>
          );
        })}
      </div>
      <StackDepth />
    </section>
  );
}
