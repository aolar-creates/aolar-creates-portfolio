import Link from "next/link";
import { getNextProject } from "@/content/projects";
import { links } from "@/content/site";
import { ui } from "@/content/ui";
import { caseHref, externalProps, t, type Locale } from "@/lib/i18n";
import { bh, sel } from "@/lib/rich-text";
import type { CaseIntegrations, CasePage } from "@/types/case";
import { fn, num } from "../text";

export function IntegrationsSection({ ig, lang }: { ig: CaseIntegrations; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-integ">
      <h2 className="bh">{bh(t(ig.title, lang))}</h2>
      <dl className="integl">
        {ig.items.map((x, i) => (
          <div key={i}>
            <dt>{t(x.t, lang)}</dt>
            <dd>{fn(t(x.d, lang))}</dd>
          </div>
        ))}
      </dl>
      {ig.note ? <p className="jnote">{fn(t(ig.note, lang))}</p> : null}
    </section>
  );
}

/* Results: big numbers (count up when revealed), source and outcomes. */
export function ResultsSection({ pg, lang }: { pg: CasePage; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-results">
      <h2 className="bh">{bh(pg.resultsBig ? t(pg.resultsBig, lang) : ui[lang].resultsBig)}</h2>
      <div className="bnums res6">
        {pg.results.map((r, i) => (
          <div key={i}>
            <b>{num(t(r.value, lang))}</b>
            <span>{fn(t(r.label, lang))}</span>
          </div>
        ))}
      </div>
      {pg.resultsSrc ? <p className="dsrc">{t(pg.resultsSrc, lang)}</p> : null}
      {pg.outcomes ? (
        <ul className="outc">
          {pg.outcomes.map((o, i) => (
            <li key={i}>{t(o, lang)}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function LearningsSection({ pg, lang }: { pg: CasePage; lang: Locale }) {
  return (
    <section className="lsec lx reveal" id="c-next">
      <h2 className="bh">{bh(pg.learningsTitle ? t(pg.learningsTitle, lang) : ui[lang].learnings)}</h2>
      <p className="jp">{fn(t(pg.learnings, lang))}</p>
    </section>
  );
}

/* Final block: thanks + contacts + the next case card. */
export function Outro({ slug, lang }: { slug: string; lang: Locale }) {
  const nx = getNextProject(slug);
  return (
    <section className="outro">
      <div className="outro-in">
        <div>
          <h2>{ui[lang].thanks}</h2>
          <div className="olinks">
            {links
              .filter((l) => l.url)
              .map((l) => (
                <a key={l.url} href={l.url} {...externalProps(l.url)}>
                  {l.url.startsWith("mailto:") ? l.url.slice(7) : t(l.label, lang)}
                </a>
              ))}
          </div>
        </div>
        {nx && nx.slug !== slug ? (
          <Link className="ncard" href={caseHref(lang, nx.slug)}>
            <span>{ui[lang].nextCase}</span>
            <b>{t(nx.title, lang)}</b>
            <p>{sel(t(nx.text, lang))}</p>
            <em>{ui[lang].seeCase}</em>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
