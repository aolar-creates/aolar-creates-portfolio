/*
  Mini-interface illustrations for the decision cards of the «Project management» case.
  Ported 1:1 from the original ILL object (pcf … pmcp). The second `ptypes` definition of the
  original overrides the first one, so only that one is ported.
*/
import type { ReactNode } from "react";
import { Ix } from "@/components/ui/iconsax";
import type { Locale } from "@/lib/i18n";
import { vars } from "../style";

/** ILL.pcf — custom field editor + table with the new column. */
function Pcf(lang: Locale) {
  const L =
    lang === "ru"
      ? {
          h: "Новое поле",
          ty: ["Текст", "Один из списка", "Несколько", "Число"],
          nm: "Бюджет",
          ap: "Для типов: Задача, Закупка",
          cols: ["Задача", "Статус", "Бюджет"],
          rows: [
            ["Договор с поставщиком", "В работе", "2 000 000"],
            ["Закупка ноутбуков", "Новая", "850 000"],
            ["Аренда офиса", "Готово", "1 200 000"],
          ],
        }
      : {
          h: "New field",
          ty: ["Text", "Single select", "Multi select", "Number"],
          nm: "Budget",
          ap: "For types: Task, Purchase",
          cols: ["Task", "Status", "Budget"],
          rows: [
            ["Supplier contract", "In progress", "2,000,000"],
            ["Laptop purchase", "New", "850,000"],
            ["Office lease", "Done", "1,200,000"],
          ],
        };
  return (
    <div className="pcf">
      <div className="pcf-m">
        <b>{L.h}</b>
        <div className="pcf-ty">
          {L.ty.map((x, i) => (
            <span key={i} className={i === 3 ? "on" : ""}>
              {x}
            </span>
          ))}
        </div>
        <div className="pcf-in">{L.nm}</div>
        <small>{L.ap}</small>
      </div>{" "}
      <div className="pcf-t">
        <div className="pcf-r h">
          {L.cols.map((c, i) => (
            <span key={i} className={i === 2 ? "nc" : ""}>
              {c}
            </span>
          ))}
        </div>
        {L.rows.map((r, k) => (
          <div key={k} className="pcf-r">
            {r.map((c, i) => (
              <span key={i} className={i === 2 ? "nc" : ""} style={vars({ "--k": k })}>
                {c}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** ILL.pchips — quick filter chips over a task list. */
function Pchips(lang: Locale) {
  const L: { c: string[]; r: [string, string, number][] } =
    lang === "ru"
      ? {
          c: ["Назначено мне", "Просроченные", "Активные"],
          r: [
            ["Согласовать бюджет", "сегодня", 1],
            ["Отчёт за квартал", "просрочено", 2],
            ["Созвон с клиентом", "завтра", 1],
            ["Обновить договор", "просрочено", 2],
            ["Ревью макетов", "пт", 3],
          ],
        }
      : {
          c: ["Assigned to me", "Overdue", "Active"],
          r: [
            ["Approve the budget", "today", 1],
            ["Quarterly report", "overdue", 2],
            ["Client call", "tomorrow", 1],
            ["Update the contract", "overdue", 2],
            ["Design review", "Fri", 3],
          ],
        };
  return (
    <div className="pch">
      <div className="pch-c">
        {L.c.map((x, i) => (
          <span key={i} style={vars({ "--i": i })}>
            {x}
          </span>
        ))}
      </div>
      <div className="pch-l">
        {L.r.map(([n, d, g], i) => (
          <div key={i} className={`pch-r g${g}`}>
            <i></i>
            <b>{n}</b>
            <small className={d.length > 8 ? "od" : ""}>{d}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

/** ILL.proad — roadmap with FS dependencies. */
function Proad(lang: Locale) {
  const L =
    lang === "ru"
      ? {
          h: "Дорожная карта",
          m: ["Окт", "Ноя", "Дек"],
          r: ["Исследование", "Дизайн", "Разработка", "Запуск"],
          z: ["Нед", "Мес", "Кв", "Год"],
          fs: "FS · сдвиг сроков",
        }
      : {
          h: "Roadmap",
          m: ["Oct", "Nov", "Dec"],
          r: ["Research", "Design", "Development", "Launch"],
          z: ["Wk", "Mo", "Q", "Yr"],
          fs: "FS · dates shift",
        };
  return (
    <div className="prd2">
      <div className="prd-h">
        <b>{L.h}</b>
        <span className="prd-z">
          {L.z.map((x, i) => (
            <i key={i} className={i === 1 ? "on" : ""}>
              {x}
            </i>
          ))}
        </span>
      </div>
      <div className="prd-m">
        <span></span>
        {L.m.map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>{" "}
      {L.r.map((n, i) => (
        <div key={i} className="prd-r">
          <em>{n}</em>
          <div className="prd-tr">
            <i className={`b${i}`}></i>
          </div>
        </div>
      ))}{" "}
      <svg className="prd-ln" viewBox="0 0 220 128" preserveAspectRatio="none" aria-hidden="true">
        <path className="l0" d="M74 16 h6 v32 h4" />
        <path className="l1" d="M118 48 h6 v32 h4" />
      </svg>
      <span className="prd-fs">{L.fs}</span>
    </div>
  );
}

/** ILL.pbulk — bulk actions bar over selected tasks. */
function Pbulk(lang: Locale) {
  const L =
    lang === "ru"
      ? {
          r: ["Согласовать смету", "Заказать мебель", "Вызвать электрика", "Проверить сроки"],
          n: "3 выбрано",
          a: ["Статус", "Исполнитель", "Срок", "Перенести"],
        }
      : {
          r: ["Approve the estimate", "Order furniture", "Call an electrician", "Check the dates"],
          n: "3 selected",
          a: ["Status", "Assignee", "Due", "Move"],
        };
  return (
    <div className="pbk">
      <div className="pbk-l">
        {L.r.map((x, i) => (
          <div key={i} className={`pbk-r${i < 3 ? " sel" : ""}`} style={vars({ "--i": i })}>
            <i></i>
            <span>{x}</span>
            <u></u>
          </div>
        ))}
      </div>
      <div className="pbk-bar">
        <b>{L.n}</b>
        {L.a.map((x, i) => (
          <span key={i} className={i === 3 ? "go" : ""}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/** ILL.ptypes (second definition) — three project types. */
function Ptypes(lang: Locale) {
  const L: [string, string[]][] =
    lang === "ru"
      ? [
          ["Базовый", ["Список", "Доска", "Дорожная карта", "Цели"]],
          ["Продвинутый", ["+ Связи задач", "+ Baseline"]],
          ["IT · Scrum", ["+ Бэклог", "+ Спринты", "+ Релизы"]],
        ]
      : [
          ["Basic", ["List", "Board", "Roadmap", "Goals"]],
          ["Advanced", ["+ Task links", "+ Baseline"]],
          ["IT · Scrum", ["+ Backlog", "+ Sprints", "+ Releases"]],
        ];
  const TI = [
    ["TaskSquare", "#E7F0FD", "#2F74D0"],
    ["Routing2", "#E3F5EC", "#1B7A4E"],
    ["Category", "#FFEDE3", "#C2541B"],
  ];
  return (
    <div className="pty">
      {L.map(([n, m], i) => (
        <div key={i} className="pty-c" style={vars({ "--i": i })}>
          <b>
            <i className="pty-ic" style={{ background: TI[i][1], color: TI[i][2] }}>
              <Ix name={TI[i][0]} size={14} />
            </i>
            {n}
          </b>
          <div>
            {m.map((x, j) => (
              <span key={j}>{x}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** ILL.pgoal — quarter goal with KPI bars. */
function Pgoal(lang: Locale) {
  const L: { g: string; n: string; k: [string, number][] } =
    lang === "ru"
      ? {
          g: "Цель квартала",
          n: "Запустить продукт в Астане",
          k: [
            ["Клиенты", 72],
            ["Выручка", 48],
            ["NPS", 90],
          ],
        }
      : {
          g: "Quarter goal",
          n: "Launch the product in Astana",
          k: [
            ["Clients", 72],
            ["Revenue", 48],
            ["NPS", 90],
          ],
        };
  return (
    <div className="pgl">
      <div className="pgl-h">
        <span className="pgl-ring">
          <i></i>
          <b>68%</b>
        </span>
        <div>
          <small>{L.g}</small>
          <b>{L.n}</b>
        </div>
      </div>
      {L.k.map(([n, v], i) => (
        <div key={i} className="pgl-k">
          <span>{n}</span>
          <div>
            <u style={vars({ "--v": `${v}%`, "--i": i })}></u>
          </div>
          <em>{v}%</em>
        </div>
      ))}
    </div>
  );
}

/** ILL.pwork — team workload heatmap for a quarter. */
function Pwork(lang: Locale) {
  const ru = lang === "ru";
  const L: { h: string; p: [string, number, string, string][] } = ru
    ? {
        h: "Загрузка команды · квартал",
        p: [
          ["АС", 96, "930ч / 960ч", ""],
          ["ДК", 112, "1 075ч / 960ч", "over"],
          ["МБ", 61, "585ч / 960ч", "under"],
          ["ЕТ", 99, "950ч / 960ч", ""],
        ],
      }
    : {
        h: "Team workload · quarter",
        p: [
          ["AS", 96, "930h / 960h", ""],
          ["DK", 112, "1,075h / 960h", "over"],
          ["MB", 61, "585h / 960h", "under"],
          ["ET", 99, "950h / 960h", ""],
        ],
      };
  const PAT = ["2222122222221", "2232332223232", "1101111011010", "2222222212222"];
  const M = ru ? ["Окт", "Ноя", "Дек"] : ["Oct", "Nov", "Dec"];
  return (
    <div className="pwk3">
      <div className="pwk3-h">
        <b>{L.h}</b>
      </div>
      <div className="pwk3-m">
        <span></span>
        <span>
          {M.map((x, i) => (
            <i key={i}>{x}</i>
          ))}
        </span>
        <span></span>
      </div>
      {L.p.map(([a, , tt, c], i) => (
        <div key={i} className="pwk3-r">
          <i className="av">{a}</i>
          <div className="pwk3-g">
            {[...PAT[i]].map((d, k) => (
              <s key={k} className={`l${d}`} style={vars({ "--k": k + i * 3 })}></s>
            ))}
          </div>
          <small className={c}>{tt}</small>
        </div>
      ))}
      <div className="pwk3-lg">
        <span>
          <s className="l1"></s>
          {ru ? "недогруз" : "under"}
        </span>
        <span>
          <s className="l2"></s>
          {ru ? "норма" : "normal"}
        </span>
        <span>
          <s className="l3"></s>
          {ru ? "перегруз" : "over"}
        </span>
      </div>
    </div>
  );
}

/** ILL.ponb — onboarding checklist of a new project. */
function Ponb(lang: Locale) {
  const L =
    lang === "ru"
      ? {
          h: "Мой проект",
          s: "Базовый · вы админ",
          t: ["Добро пожаловать в проект", "Настройте типы задач", "Свои статусы процесса", "Создайте задачу", "Первая цель", "Пригласите команду"],
        }
      : {
          h: "My Project",
          s: "Basic · you are admin",
          t: ["Welcome to the project", "Customize task types", "Custom process statuses", "Create a task", "Your first goal", "Invite your team"],
        };
  return (
    <div className="pob">
      <div className="pob-h">
        <i></i>
        <div>
          <b>{L.h}</b>
          <small>{L.s}</small>
        </div>
        <span className="pob-n2">
          <b>
            {L.t.map((x, i) => (
              <i key={i} style={vars({ "--i": i })}>
                {i + 1}
              </i>
            ))}
            <i className="z">0</i>
          </b>
          /7
        </span>
      </div>
      {L.t.map((x, i) => (
        <div key={i} className="pob-r2" style={vars({ "--i": i })}>
          <u>
            <svg viewBox="0 0 16 16">
              <path d="M4 8.4l2.6 2.6L12 5.6" />
            </svg>
          </u>
          <span>{x}</span>
        </div>
      ))}
    </div>
  );
}

/** ILL.psrc — a task created from different sources. */
function Psrc(lang: Locale) {
  const ru = lang === "ru";
  type Src = "m" | "n" | "c" | "d";
  const L: { s: [string, Src][]; t: string; f: [string, string][] } = ru
    ? {
        s: [
          ["Протокол встречи", "m"],
          ["Выделенный текст в заметке", "n"],
          ["Слот в календаре", "c"],
          ["Файл в чате Darvis", "d"],
        ],
        t: "Задача",
        f: [
          ["Бюджет", "2 000 000"],
          ["Этап", "Согласование"],
        ],
      }
    : {
        s: [
          ["Meeting minutes", "m"],
          ["Text selected in a note", "n"],
          ["A calendar slot", "c"],
          ["A file in Darvis chat", "d"],
        ],
        t: "Task",
        f: [
          ["Budget", "2,000,000"],
          ["Stage", "Approval"],
        ],
      };
  const IC: Record<Src, [string, string, string]> = {
    m: ["People", "#E7F0FD", "#2F74D0"],
    n: ["Note", "#FFF6DA", "#8A6400"],
    c: ["Calendar", "#E3F5EC", "#1B7A4E"],
    d: ["DocumentText", "#FFEDE3", "#C2541B"],
  };
  return (
    <div className="psr3">
      <div className="psr3-s">
        {L.s.map(([x, k], i) => (
          <span key={i} style={vars({ "--i": i })}>
            <i style={{ background: IC[k][1], color: IC[k][2] }}>
              <Ix name={IC[k][0]} size={15} />
            </i>
            {x}
            <u></u>
          </span>
        ))}
      </div>
      <div className="psr3-t">
        <b>
          <i>
            <Ix name="TickCircle" size={15} />
          </i>
          {L.t}
        </b>
        {L.f.map(([k, v], i) => (
          <div key={i}>
            <small>{k}</small>
            <span>{v}</span>
          </div>
        ))}
        <div className="psr3-from">
          <small>{ru ? "Источник" : "Source"}</small>
          <em>
            {L.s.map(([x, k], i) => (
              <span key={i} style={vars({ "--i": i })}>
                <i style={{ background: IC[k][1], color: IC[k][2] }}>
                  <Ix name={IC[k][0]} size={11} />
                </i>
                {x}
              </span>
            ))}
          </em>
        </div>
      </div>
    </div>
  );
}

/** ILL.pmcp — external AI assistant querying projects over MCP. */
function Pmcp(lang: Locale) {
  const L =
    lang === "ru"
      ? {
          q: "Какие задачи в проекте «Запуск» просрочены?",
          a: "3 задачи просрочены, самая старая — «Договор с поставщиком»",
          tool: "Darlean · проекты",
          n: "62 инструмента · с правами пользователя",
        }
      : {
          q: "Which tasks in “Launch” are overdue?",
          a: "3 tasks are overdue, the oldest is “Supplier contract”",
          tool: "Darlean · projects",
          n: "62 tools · with the user’s permissions",
        };
  return (
    <div className="pmc">
      <div className="pmc-h">
        <i></i>
        <i></i>
        <i></i>
        <span>Claude · ChatGPT</span>
      </div>
      <p className="pmc-q">{L.q}</p>
      <div className="pmc-tool">
        <b>⚙</b>
        {L.tool}
      </div>
      <p className="pmc-a">{L.a}</p>
      <small>{L.n}</small>
    </div>
  );
}

export const projectsIllustrations: Record<string, (lang: Locale) => ReactNode> = {
  pcf: Pcf,
  pchips: Pchips,
  proad: Proad,
  pbulk: Pbulk,
  ptypes: Ptypes,
  pgoal: Pgoal,
  pwork: Pwork,
  ponb: Ponb,
  psrc: Psrc,
  pmcp: Pmcp,
};
