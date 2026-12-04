import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { vars } from "../style";

/*
  Mini scenes for the pain cards of the «Project management» case («Task» block).
  Ported 1:1 from the original PNV map.
*/

type Ill = (lang: Locale) => ReactNode;

/* apps — the work is scattered across messengers, calls and spreadsheets */
const apps: Ill = (lang) => {
  const A =
    lang === "ru"
      ? [
          ["#25D366", "WhatsApp", "Отчёт к пятнице успеем?"],
          ["#2D8CFF", "Zoom", "…обсудили сроки"],
          ["#1D7044", "Excel", "Срок: ?"],
        ]
      : [
          ["#25D366", "WhatsApp", "Report by Friday, ok?"],
          ["#2D8CFF", "Zoom", "…discussed dates"],
          ["#1D7044", "Excel", "Due: ?"],
        ];
  return (
    <div className="pl3">
      {A.map(([c, n, m], k) => (
        <div key={k} className="pl3-r" style={vars({ "--k": k })}>
          <i style={{ background: c }}></i>
          <b>{n}</b>
          <span>{m}</span>
        </div>
      ))}
      <em>?</em>
    </div>
  );
};

/* ask — status has to be chased in chat */
const ask: Ill = (lang) => {
  const ru = lang === "ru";
  const L = ru ? ["Что по задаче?", "Уже готово?", "Когда будет?"] : ["How’s the task?", "Done yet?", "When will it be ready?"];
  return (
    <div className="pl3 pl3-ask">
      {L.map((m, k) => (
        <div key={k} className="pl3-b" style={vars({ "--k": k })}>
          {m}
        </div>
      ))}
      <div className="pl3-t">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <small>{ru ? "Исполнитель · был(а) вчера" : "Assignee · last seen yesterday"}</small>
    </div>
  );
};

/* size — the same views for one person and for a team of twelve */
const size: Ill = (lang) => {
  const ru = lang === "ru";
  const L = ru ? ["Список", "Доска", "Карта", "Цели"] : ["List", "Board", "Roadmap", "Goals"];
  const tabs = L.map((x, i) => <i key={i}>{x}</i>);
  return (
    <div className="pl3 pl3-sz">
      <div className="pl3-c">
        <b>{ru ? "Мои дела" : "My to-dos"}</b>
        <small>{ru ? "1 человек" : "1 person"}</small>
        <p>{tabs}</p>
      </div>
      <em>=</em>
      <div className="pl3-c">
        <b>{ru ? "Спринт 12" : "Sprint 12"}</b>
        <small>{ru ? "12 человек" : "12 people"}</small>
        <p>{tabs}</p>
      </div>
    </div>
  );
};

export const painIllustrations: Record<string, Ill> = { apps, ask, size };
