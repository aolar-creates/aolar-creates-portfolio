import { aiProject } from "@/content/projects/ai";
import { Ix } from "@/components/ui/iconsax";
import { t, type Locale } from "@/lib/i18n";
import { bh } from "@/lib/rich-text";
import { AskBar, DarvisSpark, Pill } from "./parts";
import { DecNav } from "./dec-nav";
import type { CSSProperties, ReactNode } from "react";

/* Decisions (`.x-dec3`): horizontal cards with small Darvis mock windows; arrows scroll the track. */

const M = {
  ru: {
    pill: "Решения",
    files: ["Сделай задачи из плана работ", "План работ.docx", "19 задач из файла", "Создано"],
    list: ["Согласовать смету", "Заказать материалы", "Созвон с подрядчиком"],
    ask: "Спросить Darvis",
    clarify: ["Перенести одну встречу или всю серию?", "Только эту", "Всю серию", "1 из 2", "Пропустить"],
    alert: ["Красная зона", "сейчас", "Запуск рассылки", "осталось 20% времени · исполнитель молчит", "Эскалировать автору", "Открыть"],
    onboard: ["Запускаем ремонт офиса к марту", "Ремонт офиса", "до марта · 3 этапа", "Создан"],
  },
  en: {
    pill: "Decisions",
    files: ["Make tasks from the work plan", "Work plan.docx", "19 tasks from a file", "Created"],
    list: ["Approve the estimate", "Order materials", "Call the contractor"],
    ask: "Ask Darvis",
    clarify: ["Move just this one or the whole series?", "Just this one", "Whole series", "1 of 2", "Skip"],
    alert: ["Red zone", "now", "Newsletter launch", "20% of time left · the assignee is silent", "Escalate to author", "Open"],
    onboard: ["We’re renovating the office by March", "Office renovation", "due March · 3 stages", "Created"],
  },
};

const TIMES = ["9:41", "10:05", "11:20", "14:00", "9:00"];

function illustrations(lang: Locale): ReactNode[] {
  const m = M[lang];
  return [
    <>
      <div className="xd-u xd-fu">
        {m.files[0]}
        <span className="xd-fl">
          <i>DOCX</i>
          {m.files[1]}
        </span>
      </div>
      <div className="xd-card xd-res">
        <i className="xd-tile">
          <Ix name="TaskSquare" size={16} />
        </i>
        <span>
          <b>{m.files[2]}</b>
          <small>{m.files[1]}</small>
        </span>
        <em>
          <Ix name="TickCircle" size={15} />
          {m.files[3]}
        </em>
      </div>
    </>,
    <>
      <div className="xd-card">
        {m.list.map((x, i) => (
          <div className="xd-row" key={x}>
            <i className={i ? "xd-cb" : "xd-cb on"} />
            <b>{x}</b>
          </div>
        ))}
      </div>
      <AskBar cls="xd-bar xap" inner="span" label={m.ask} />
    </>,
    <>
      <div className="xd-bot">
        <DarvisSpark />
        <b>Darvis</b>
      </div>
      <p className="xd-q">{m.clarify[0]}</p>
      <div className="xd-card xd-opts">
        <div className="on">
          <i />
          {m.clarify[1]}
        </div>
        <div>
          <i />
          {m.clarify[2]}
        </div>
        <footer>
          <span>{m.clarify[3]}</span>
          <u>{m.clarify[4]}</u>
        </footer>
      </div>
    </>,
    <div className="xd-card xd-alert" key="alert">
      <header>
        <i className="xd-dot" />
        <small>{m.alert[0]}</small>
        <em>{m.alert[1]}</em>
      </header>
      <b>{m.alert[2]}</b>
      <span>{m.alert[3]}</span>
      <div className="xd-btns">
        <u className="p">{m.alert[4]}</u>
        <u>{m.alert[5]}</u>
      </div>
    </div>,
    <>
      <div className="xd-steps">
        <i className="on" />
        <i className="on" />
        <i className="on" />
        <i className="on" />
      </div>
      <div className="xd-u">{m.onboard[0]}</div>
      <div className="xd-card xd-res">
        <i className="xd-tile">
          <Ix name="Folder2" size={16} />
        </i>
        <span>
          <b>{m.onboard[1]}</b>
          <small>{m.onboard[2]}</small>
        </span>
        <em>
          <Ix name="TickCircle" size={15} />
          {m.onboard[3]}
        </em>
      </div>
    </>,
  ];
}

export function AiDecisions({ lang, n }: { lang: Locale; n: number }) {
  const pg = aiProject.page;
  const ill = illustrations(lang);
  return (
    <section className="x-sec x-dec3 x-rv" id="c-x6">
      <div className="x-head x-bh">
        <Pill k="spark" n={n}>
          {M[lang].pill}
        </Pill>
        <h2>{bh(t(pg.decisionsTitle, lang))}</h2>
        <DecNav />
      </div>
      <div className="xd-row-w">
        <div className="xd-track">
          {pg.decisions.map((d, i) => (
            <article className="xd-c" style={{ "--n": i } as CSSProperties} key={d.title.en}>
              <div className="xd-ill">
                <div className="xd-win">
                  <header>
                    <i>
                      <DarvisSpark />
                    </i>
                    <b>Darvis</b>
                    <span>{TIMES[i]}</span>
                  </header>
                  <div className="xd-wb">{ill[i]}</div>
                </div>
              </div>
              <div className="xd-tx">
                <em>0{i + 1}</em>
                <h3>{t(d.title, lang)}</h3>
                <s>{t(d.problem, lang)}</s>
                <p>{t(d.text, lang)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
