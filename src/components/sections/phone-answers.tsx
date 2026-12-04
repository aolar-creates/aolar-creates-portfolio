import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { alinaApp } from "@/content/alina-app";
import { links, now, person, positioning, strengths } from "@/content/site";
import { ui } from "@/content/ui";
import { caseHref, externalProps, t, type Locale } from "@/lib/i18n";
import { plain } from "@/lib/rich-text";
import type { HomeProject, PhoneAnswerKey } from "@/types/home";
import { ExpSince, PhoneClockTime } from "./phone-live";
import { PhoneIcon, linkIcon } from "./phone-icons";

/*
  Scripted answers of the hero phone mini app (original `alAnswer`), rendered on
  the server for one language and handed to the client app as props.
*/

const DEFAULT_GRAD = ["#CFE1FC", "#E4EEFD", "#F3F7FE"];

function CaseCard({ p, lang }: { p: HomeProject; lang: Locale }) {
  const g = p.grad || DEFAULT_GRAD;
  const style = { "--g1": g[0], "--g2": g[1] } as CSSProperties;
  const inner = (
    <>
      <span className="al-cm">
        <b>{p.metric ? p.metric.value : ""}</b>
        <small>{p.metric ? t(p.metric.label, lang) : ""}</small>
      </span>
      <span className="al-ct">
        <b>{t(p.title, lang)}</b>
        <small>
          {t(p.type || "", lang)} · {p.year || ""}
        </small>
      </span>
      <span className="al-go">{p.page ? <PhoneIcon name="arr" size={16} stroke={2.2} /> : ui[lang].soon}</span>
    </>
  );
  return p.page ? (
    <Link className="al-case" href={caseHref(lang, p.slug)} style={style}>
      {inner}
    </Link>
  ) : (
    <a className="al-case" style={style}>
      {inner}
    </a>
  );
}

function ContactButtons({ lang }: { lang: Locale }) {
  return (
    <div className="al-cbtns">
      {links
        .filter((l) => l.url)
        .map((l) => {
          const [k, c] = linkIcon(l.url);
          return (
            <a key={l.url} href={l.url} {...externalProps(l.url)}>
              <i style={{ background: c }}>
                <PhoneIcon name={k} size={15} stroke={2} />
              </i>
              {t(l.label, lang)}
            </a>
          );
        })}
    </div>
  );
}

const List = ({ items }: { items: { pf: ReactNode; h: string; d: string }[] }) => (
  <div className="al-list">
    {items.map((x, i) => (
      <div key={i}>
        <span className="al-pf">{x.pf}</span>
        <span>
          <b>{x.h}</b>
          <small>{x.d}</small>
        </span>
      </div>
    ))}
  </div>
);

export function buildPhoneAnswers(lang: Locale, main: HomeProject, aiCase: HomeProject | undefined): Record<PhoneAnswerKey, ReactNode> {
  const p = person;
  const tr = (v: Parameters<typeof t>[0]) => t(v, lang);
  const copy = alinaApp.copy;
  const u = ui[lang];
  const nowText = tr(now);
  return {
    who: (
      <>
        <p>
          {tr(p.role)}. {plain(tr(positioning))}
        </p>
        {p.open && (
          <p className="al-ok">
            <i></i>
            {tr(p.seeking)}
          </p>
        )}
      </>
    ),
    strong: <List items={strengths.map((s) => ({ pf: s.proof, h: tr(s.title), d: tr(s.text) }))} />,
    main: (
      <>
        <p>
          {tr(copy.mainLead)} {tr(main.title)}: {main.metric?.value} {tr(main.metric?.label)}.
        </p>
        <CaseCard p={main} lang={lang} />
      </>
    ),
    ai: (
      <>
        <p>
          {tr(strengths[1].title)}: {tr(strengths[1].text).toLowerCase()}. {tr(copy.aiMore)}
        </p>
        {aiCase && <CaseCard p={aiCase} lang={lang} />}
      </>
    ),
    now: (
      <p>
        {u.now}: {nowText.charAt(0).toLowerCase() + nowText.slice(1)}.
      </p>
    ),
    tools: (
      <>
        <p>{tr(copy.toolsLead)}</p>
        <List items={p.tools.map((x) => ({ pf: x.k, h: x.n, d: tr(x.d) }))} />
      </>
    ),
    proud: <p>{tr(p.proud)}</p>,
    argue: (
      <>
        <p>{tr(p.argue)}</p>
        {p.argueExample && <p>{tr(p.argueExample)}</p>}
        <CaseCard p={main} lang={lang} />
      </>
    ),
    ds: <p>{tr(p.ds)}</p>,
    metrics: (
      <>
        <p>{tr(p.metrics.how)}</p>
        <p>{tr(p.metrics.example)}</p>
        <CaseCard p={main} lang={lang} />
      </>
    ),
    process: (
      <>
        <p>{tr(p.process.intro)}</p>
        <List items={p.process.steps.map((x, i) => ({ pf: i + 1, h: tr(x.h), d: tr(x.d) }))} />
      </>
    ),
    work: (
      <>
        <p>{tr(p.work.intro)}</p>
        <List items={p.work.items.map((x) => ({ pf: x.k, h: tr(x.h), d: tr(x.d) }))} />
      </>
    ),
    edu: <p>{tr(p.education)}</p>,
    lang: <p>{tr(p.languages)}</p>,
    exp: (
      <>
        <p>
          <ExpSince template={tr(copy.expSince)} start={p.careerStart} lang={lang} /> {tr(p.careerPath)}
        </p>
        <p>{tr(p.team)}</p>
      </>
    ),
    domain: (
      <>
        <p>{tr(p.domains)}</p>
        <p>{tr(p.notDomains)}</p>
      </>
    ),
    format: (
      <>
        <p>{tr(p.format)}</p>
        <p className="al-ok">
          <i></i>
          {tr(p.city)} · {p.utc}
        </p>
      </>
    ),
    where: (
      <p>
        {tr(p.city)} · {p.utc}. {tr(copy.whereBefore)} <PhoneClockTime timeZone={p.timezone} />
        {tr(copy.whereAfter)} — {u.reply}.
      </p>
    ),
    contact: (
      <>
        <p>
          {tr(copy.contactLead)} {u.reply}.
        </p>
        <ContactButtons lang={lang} />
      </>
    ),
    hobby: alinaApp.hobby ? (
      <p>{tr(alinaApp.hobby)}</p>
    ) : (
      <>
        <p>{tr(copy.hobbyLead)}</p>
        <ContactButtons lang={lang} />
      </>
    ),
    fallback: (
      <>
        <p>{tr(alinaApp.fallback)}</p>
        <ContactButtons lang={lang} />
      </>
    ),
  };
}
