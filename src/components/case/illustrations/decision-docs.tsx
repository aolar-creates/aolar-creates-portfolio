import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { FileIcon } from "../file-icon";
import { vars } from "../style";

/*
  Decision-card and task illustrations of the «Document flow» and «Requests» cases
  (HTML mock UI, no images). Ported 1:1 from the original ILL map.
*/

type Ill = (lang: Locale) => ReactNode;

/* chaos — hand-built process turning into an ordered template (requests, «Task» block) */
const chaos: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { h: "Процесс «Командировка»", e0: "собирают вручную", e1: "по шаблону", t0: "Хаос", t1: "Порядок", q: "Кто согласует?", n: ["Инициатор", "Руководитель", "Бухгалтерия", "HR", "✓ Подпись ЭЦП"] }
      : { h: "“Business trip” process", e0: "built by hand", e1: "from a template", t0: "Chaos", t1: "Order", q: "Who approves?", n: ["Initiator", "Manager", "Accounting", "HR", "✓ E-signature"] };
  const P = [
    [60, 24, -8, 150, 14],
    [214, 62, 6, 150, 54],
    [92, 120, 10, 92, 98],
    [236, 128, -12, 208, 98],
    [150, 92, 4, 150, 146],
  ];
  return (
    <div className="ch3">
      <div className="ch3-h">
        <b>{L.h}</b>
        <em className="e0">{L.e0}</em>
        <em className="e1">{L.e1}</em>
      </div>
      <div className="ch3-cv">
        <svg className="mess" viewBox="0 0 300 192" aria-hidden="true">
          <path d="M60 36 C140 10 120 120 214 74 M214 74 C260 120 60 70 92 132 M92 132 C150 170 260 60 236 140 M150 104 C40 90 260 20 60 36 M236 140 C200 100 120 140 150 104" />
        </svg>
        <svg className="ord" viewBox="0 0 300 192" aria-hidden="true">
          <path d="M150 38 V54 M150 78 V88 M92 88 H208 M92 88 V98 M208 88 V98 M92 122 V134 M208 122 V134 M92 134 H208 M150 134 V146" />
        </svg>
        {L.n.map((x, i) => (
          <span
            key={i}
            className={`n${i === 4 ? " ok" : ""}`}
            style={vars({ "--x0": `${P[i][0]}px`, "--y0": `${P[i][1]}px`, "--r0": `${P[i][2]}deg`, "--x1": `${P[i][3]}px`, "--y1": `${P[i][4]}px` })}
          >
            {x}
          </span>
        ))}
        <span className="q">{L.q}</span>
      </div>
      <span className="ch3-tag t0">{L.t0}</span>
      <span className="ch3-tag t1">{L.t1}</span>
    </div>
  );
};

/* gallery — template gallery with a lifted card */
const gallery: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { b: ["Приказ о приёме", "Командировка"], h: "Заявление на отпуск", m: "Кадровые · 4 шага", st: ["Сотрудник", "Руководитель", "HR", "Подпись"], go: "Начать шаблон", ok: "Опубликован" }
      : { b: ["Hiring order", "Business trip"], h: "Leave request", m: "HR · 4 steps", st: ["Employee", "Manager", "HR", "Signing"], go: "Use template", ok: "Published" };
  return (
    <div className="g2">
      <div className="g2-bk a">
        <i></i>
        <b>{L.b[0]}</b>
      </div>
      <div className="g2-bk b">
        <i></i>
        <b>{L.b[1]}</b>
      </div>
      <div className="g2-c">
        <div className="g2-h">
          <i></i>
          <div>
            <b>{L.h}</b>
            <small>{L.m}</small>
          </div>
        </div>
        <div className="g2-rt">
          {L.st.map((x, i) => (
            <span key={i} style={vars({ "--i": i })}>
              <u></u>
              <em>{x}</em>
            </span>
          ))}
        </div>
        <div className="g2-ft">
          <span className="g2-go">{`${L.go} →`}</span>
          <span className="g2-ok">{`✓ ${L.ok}`}</span>
        </div>
      </div>
    </div>
  );
};

/* branch — parallel approvals and a condition branch */
const branch: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { a: "Сотрудник", as: "Заявление", l: ["СБ", "Юрист", "Бухгалтерия"], c: "Есть отпуск?", y: "Компенсация", d: "Готово", par: "Параллельно" }
      : { a: "Employee", as: "Request", l: ["Security", "Legal", "Accounting"], c: "Unused leave?", y: "Compensation", d: "Done", par: "In parallel" };
  const P = ["M160 36 V56 H55 V214 H160 V232", "M160 36 V232", "M160 36 V56 H265 V214 H160 V232"];
  return (
    <div className="b2">
      <svg viewBox="0 0 320 270" aria-hidden="true">
        <path d="M160 36 V56 M55 56 H265 M55 56 V70 M160 56 V70 M265 56 V70 M55 100 V214 M160 100 V214 M265 100 V118 M265 148 V166 M265 192 V214 M55 214 H265 M160 214 V232" />
      </svg>
      {P.map((d, i) => (
        <i key={i} className="b2-dot" style={{ offsetPath: `path('${d}')`, ...vars({ "--i": i }) }}></i>
      ))}
      <div className="b2-n a" style={{ left: 95, top: 0, width: 130 }}>
        <b>{L.a}</b>
        <small>{L.as}</small>
      </div>
      <span className="b2-par">{L.par}</span>
      {L.l.map((x, i) => (
        <div key={i} className="b2-n l" style={{ left: [9, 114, 219][i], top: 70, width: 92 }}>
          <b>{x}</b>
        </div>
      ))}
      <div className="b2-c" style={{ left: 215, top: 118 }}>
        {`◆ ${L.c}`}
      </div>
      <div className="b2-n y" style={{ left: 219, top: 166, width: 92 }}>
        <b>{L.y}</b>
      </div>
      <div className="b2-n d" style={{ left: 115, top: 232, width: 90 }}>
        <b>{`✓ ${L.d}`}</b>
      </div>
    </div>
  );
};

/* deputy — org chart with a deputy taking over an approval */
const deputy: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { ceo: "Генеральный директор", fd: "Финансовый директор", off: "На больничном", hr: "HR-директор", gb: "Главный бухгалтер", dep: "Замещает", task: "Согласование заявки → Главный бухгалтер" }
      : { ceo: "CEO", fd: "Finance director", off: "On sick leave", hr: "HR director", gb: "Chief accountant", dep: "Deputy", task: "Request approval → Chief accountant" };
  return (
    <div className="org">
      <div className="org-n top">
        <i>ГД</i>
        <b>{L.ceo}</b>
      </div>
      <u className="org-v"></u>
      <div className="org-row">
        <u className="org-hz"></u>
        <div className="org-col">
          <div className="org-n off">
            <i>ФД</i>
            <div>
              <b>{L.fd}</b>
              <em className="o">{L.off}</em>
            </div>
          </div>
          <u className="org-v"></u>
          <div className="org-n on">
            <i>ГБ</i>
            <div>
              <b>{L.gb}</b>
              <em className="b">{L.dep}</em>
            </div>
          </div>
        </div>
        <div className="org-col">
          <div className="org-n">
            <i>HR</i>
            <b>{L.hr}</b>
          </div>
        </div>
      </div>
      <div className="org-task">{`✓ ${L.task}`}</div>
    </div>
  );
};

/* autostart — an approved request starts the next process and copies its fields */
const autostart: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { a: "Заявка на командировку", as: "Согласовано", b: "Приказ о командировке", bs: "Запущен сам", run: "⚡ Автозапуск", f: [["ФИО", "Айгерим С."], ["Даты", "12–15 дек"], ["Город", "Астана"]] }
      : { a: "Business trip request", as: "Approved", b: "Business trip order", bs: "Started itself", run: "⚡ Autostart", f: [["Name", "Aigerim S."], ["Dates", "12–15 Dec"], ["City", "Astana"]] };
  return (
    <div className="a2">
      <div className="a2-c a">
        <div className="a2-h">
          <b>{L.a}</b>
          <em className="ok">{L.as}</em>
        </div>
        {L.f.map(([k, v], i) => (
          <div key={i} className="a2-f">
            <small>{k}</small>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <span className="a2-run">{L.run}</span>
      <div className="a2-c b">
        <div className="a2-h">
          <b>{L.b}</b>
          <em className="st">{L.bs}</em>
        </div>
        {L.f.map(([k, v], i) => (
          <div key={i} className="a2-f">
            <small>{k}</small>
            <span style={vars({ "--i": i })}>{v}</span>
          </div>
        ))}
      </div>
      {L.f.map(([, v], i) => (
        <span key={i} className="a2-fly" style={{ ...vars({ "--i": i }), top: 50 + i * 24 }}>
          {v}
        </span>
      ))}
    </div>
  );
};

/* route — signing order: four steps with participants */
const ROUTE_ICONS: Record<string, ReactNode> = {
  send: <path d="M3 11l18-8-8 18-2-8-8-2z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  sign: <path d="M4 20c4-1 6-6 9-10s5-5 7-4-3 6-6 9-4 5-1 5 4-2 5-2" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
};

const route: Ill = (lang) => {
  const S: [string, string, string, string, string, string[]][] =
    lang === "ru"
      ? [
          ["send", "Создание документа", "Инициатор", "Отправил", "rt-ok", ["АК"]],
          ["user", "Согласование", "Параллельно", "Согласовали", "rt-ok", ["ЮР", "ФН"]],
          ["sign", "Подпись компании", "Директор", "Ваша очередь", "rt-now", ["ДР"]],
          ["lock", "Подпись контрагента", "После компании", "Ждёт очереди", "rt-wait", ["КА"]],
        ]
      : [
          ["send", "Document created", "Initiator", "Sent", "rt-ok", ["AU"]],
          ["user", "Approval", "In parallel", "Approved", "rt-ok", ["LG", "FN"]],
          ["sign", "Company signature", "Director", "Your turn", "rt-now", ["DR"]],
          ["lock", "Counterparty signature", "After the company", "Waiting", "rt-wait", ["CP"]],
        ];
  return (
    <div className="rt rt-h">
      {S.map(([icn, t1, t2, st, cls, avs], k) => [
        <div key={`t${k}`} className={`rt-tile ${cls}`}>
          <span className="rt-st" title={st}></span>
          <span className="rt-ic">
            <svg viewBox="0 0 24 24">{ROUTE_ICONS[icn]}</svg>
          </span>
          <b className="rt-t">{t1}</b>
          <small className="rt-s">{t2}</small>
          <div className="rt-who">
            <div className="rt-avs">
              {avs.map((x, n) => (
                <i key={n} className={`av a${(k + n) % 4}`}>
                  {x}
                </i>
              ))}
              {k === 1 && <i className="rt-more">+2</i>}
            </div>
            <em>{st}</em>
          </div>
        </div>,
        k < 3 ? <u key={`a${k}`} className="rt-arr"></u> : null,
      ])}
    </div>
  );
};

/* bulk — batch signing summary with a retry for the failed ones */
const bulk: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { t: "Пакет актов", of: "22 из 24", ok: "Подписан", err: "Ошибка подписи", d: "Акт №", retry: "Повторить для 2" }
      : { t: "Batch of acts", of: "22 of 24", ok: "Signed", err: "Signing error", d: "Act No.", retry: "Retry for 2" };
  const row = (n: number, ok: boolean) => (
    <div className={`bk-r${ok ? "" : " err"}`}>
      <b>{`${L.d} ${n}`}</b>
      <em>{ok ? L.ok : L.err}</em>
    </div>
  );
  return (
    <div className="bk">
      <div className="bk-h">
        <b>{L.t}</b>
        <span>{L.of}</span>
      </div>
      <div className="bk-l">
        {row(112, true)}
        {row(113, true)}
        {row(114, false)}
      </div>
      <div className="bk-btn">{L.retry}</div>
    </div>
  );
};

/* search — counterparty lookup by BIN / IIN / email */
const search: Ill = (lang) => {
  const ru = lang === "ru";
  const L = ru ? ["БИН / ИИН, email или название", "Контрагент", "Отправить на подпись"] : ["BIN / IIN, email or name", "Counterparty", "Send for signature"];
  return (
    <div className="isearch">
      <div className="f">
        {L[0]}
        <i></i>
      </div>
      <div className="hit">
        <b>{L[1]}</b>
        <span>{`${ru ? "БИН" : "BIN"} 2104 •••• 0187`}</span>
      </div>
      <div className="btn1">{L[2]}</div>
    </div>
  );
};

/* inbox — the company's shared inbox */
const inbox: Ill = (lang) => {
  const L = lang === "ru" ? ["Общий ящик", "Акт сверки", "Договор поставки", "Счёт", "Распределить"] : ["Shared inbox", "Reconciliation act", "Supply agreement", "Invoice", "Route"];
  return (
    <div className="iinbox">
      <b>{L[0]}</b>
      {[L[1], L[2], L[3]].map((x, i) => (
        <div key={i} className={i === 0 ? "on" : ""}>
          <i></i>
          <span>{x}</span>
          {i === 0 && <em>{L[4]}</em>}
        </div>
      ))}
    </div>
  );
};

/* bpm — a document inside a request: signing is a process step */
const bpm: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { t: "Заявка на закупку", n: "№ 318 · Закупки", st: "На подписи", steps: ["Заявка", "Согласование", "Подпись контрагента"], doc: "Договор поставки.docx", src: "из шаблона заявки", t2: "Заявка на найм", st2: "Согласовано" }
      : { t: "Purchase request", n: "No. 318 · Procurement", st: "Signing", steps: ["Request", "Approval", "Counterparty signs"], doc: "Supply agreement.docx", src: "from the request template", t2: "Hiring request", st2: "Approved" };
  return (
    <div className="rq">
      <div className="rq-card back">
        <b>{L.t2}</b>
        <em>{L.st2}</em>
      </div>
      <div className="rq-card">
        <div className="rq-h">
          <span className="rq-ic"></span>
          <div>
            <b>{L.t}</b>
            <small>{L.n}</small>
          </div>
          <em>{L.st}</em>
        </div>
        <div className="rq-steps">
          {L.steps.map((s, k) => (
            <div key={k} className={k < 2 ? "rs-ok" : "rs-on"}>
              <i></i>
              <span>{s}</span>
            </div>
          ))}
        </div>
        <div className="rq-doc">
          <FileIcon ext="DOCX" color="#2F64D6" />
          <div>
            <b>{L.doc}</b>
            <small>{L.src}</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export const docsIllustrations: Record<string, Ill> = { chaos, gallery, branch, deputy, autostart, route, bulk, search, inbox, bpm };
