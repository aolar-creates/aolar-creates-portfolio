import Link from "next/link";
import { Controls } from "@/components/ui/controls";
import { alinaApp, phone } from "@/content/alina-app";
import { projects } from "@/content/projects";
import { cvLink, links, metric, now, person, positioning, strengths } from "@/content/site";
import { ui } from "@/content/ui";
import { caseHref, externalProps, homeHref, resolveHref, t, type Locale } from "@/lib/i18n";
import { hl } from "@/lib/rich-text";
import type { HomeProject, PhoneAppProps, PhoneIntent } from "@/types/home";
import { buildPhoneAnswers } from "./phone-answers";
import { PhoneTile } from "./phone-app";

/* Home bento (original `renderHero`): intro, phone mini app, «now», metric, strengths, featured case, contacts. */

const taskHref = (link: string, lang: Locale) =>
  link === "cv" ? cvLink() : link === "email" ? `mailto:${person.email}` : link ? resolveHref(link, lang) : null;

export function Hero({ lang }: { lang: Locale }) {
  const u = ui[lang];
  const main: HomeProject = projects[0];
  const aiCase: HomeProject | undefined = projects.find((x) => x.slug === "ai");
  const featHref = main.page ? caseHref(lang, main.slug) : homeHref(lang, "work");

  const phoneProps: PhoneAppProps = {
    lang,
    ini: t(person.name, lang)
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2),
    title: t(phone.title, lang).replace("\n", " "),
    sub: t(phone.sub, lang),
    doneSub: t(phone.doneSub, lang),
    tasks: phone.tasks.map((task) => ({ title: t(task.title, lang), sub: t(task.sub, lang), href: taskHref(task.link, lang) })),
    questions: alinaApp.questions.map((x) => ({ q: t(x.q, lang), intent: x.intent })),
    rotate: alinaApp.rotate[lang],
    placeholder: t(alinaApp.placeholder, lang),
    keys: Object.entries(alinaApp.keys) as [PhoneIntent, string[]][],
    answers: buildPhoneAnswers(lang, main, aiCase),
    labels: { of: u.of, done: u.done, write: u.write, back: t(alinaApp.copy.back, lang), typing: t(alinaApp.copy.typing, lang) },
  };

  return (
    <main className="bento" id="app">
      <section className="t intro">
        <div className="top">
          <span className="lbl">{t(person.role, lang)}</span>
          <Controls lang={lang} />
        </div>
        <h1>{t(person.name, lang)}</h1>
        <p>{hl(t(positioning, lang))}</p>
        <div className="row">
          {person.open && <span className="open">{u.open}</span>}
          <Link className="btn dark" href={homeHref(lang, "contact")}>
            {u.write}
          </Link>
        </div>
      </section>

      <PhoneTile {...phoneProps} />

      <Link className="t now" href={caseHref(lang, "ai")}>
        <span className="lbl">{u.now}</span>
        <b>
          {t(now, lang)} <span className="now-go">→</span>
        </b>
      </Link>

      <section className="t metric">
        <span className="lbl">{u.featured}</span>
        <b className="big">{metric.value}</b>
        <span className="lbl">{t(metric.label, lang)}</span>
      </section>

      <section className="t how">
        <span className="lbl">{u.strengths}</span>
        <ul>
          {strengths.map((s) => (
            <li key={s.proof}>
              <div>
                <b>{t(s.title, lang)}</b>
                <small>{t(s.text, lang)}</small>
              </div>
              <span className="proof">{s.proof}</span>
            </li>
          ))}
        </ul>
      </section>

      <Link className="t feat" href={featHref}>
        <span className="lbl">
          {u.featured} · {main.year}
        </span>
        <div className="lb">
          <b>{t(main.title, lang)}</b>
          <span className="fm">
            {main.metric?.value} {t(main.metric?.label, lang)}
          </span>
          <span className="more">
            {u.readCase}{" "}
            <span className="go">
              <span className="ar">→</span>
            </span>
          </span>
        </div>
      </Link>

      <section className="t links">
        <span className="lbl">{u.contacts}</span>
        {links
          .filter((l) => l.url)
          .map((l) => (
            <a key={l.url} href={l.url} {...externalProps(l.url)}>
              {t(l.label, lang)}
            </a>
          ))}
      </section>
    </main>
  );
}
