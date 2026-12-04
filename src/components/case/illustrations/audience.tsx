import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { FileIcon } from "../file-icon";
import { vars } from "../style";

/*
  Animated mini scenes for the audience cards («Who it's for»).
  Ported 1:1 from the original UILL map (only the scenes used by live cases).
*/

type Ill = (lang: Locale) => ReactNode;

/* adm — admin drags a signing step into the process builder (requests) */
const adm: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { h: "Конструктор", pub: "Опубликовать", pal: ["Согласование", "Условие", "Подпись"], n: ["Инициатор", "Руководитель", "Подпись ЭЦП"] }
      : { h: "Builder", pub: "Publish", pal: ["Approval", "Condition", "Signing"], n: ["Initiator", "Manager", "E-signature"] };
  return (
    <div className="u-card adm2">
      <div className="cb-h">
        <b>{L.h}</b>
        <span>{L.pub}</span>
      </div>
      <div className="adm2-b">
        <div className="adm2-p">
          {L.pal.map((x, i) => (
            <span key={i} className={i === 2 ? "drag" : ""}>
              <i></i>
              {x}
            </span>
          ))}
        </div>
        <div className="adm2-cv">
          <div className="bz-n s">{L.n[0]}</div>
          <u className="bz-v sm"></u>
          <div className="bz-n s">{L.n[1]}</div>
          <u className="bz-v sm adm2-l"></u>
          <div className="bz-n s on adm2-new">{L.n[2]}</div>
          <span className="adm2-slot"></span>
        </div>
        <span className="adm2-fly">
          <i></i>
          {L.pal[2]}
        </span>
        <i className="adm2-cur"></i>
      </div>
    </div>
  );
};

/* emp — employee picks a request type */
const emp: Ill = (lang) => {
  const L = lang === "ru" ? ["Отпуск", "Командировка", "Закупка", "Справка с места работы"] : ["Leave", "Business trip", "Purchase", "Employment letter"];
  return (
    <div className="u-card bz-pick">
      {L.map((x, i) => (
        <div key={i} className={i === 0 ? "on" : ""}>
          <i></i>
          {x}
        </div>
      ))}
    </div>
  );
};

/* apr — approver's decision buttons */
const apr: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { t: "Заявка на отпуск", d: "12–26 декабря · 14 дней", a: "Утвердить", r: "На доработку", x: "Отклонить" }
      : { t: "Leave request", d: "12–26 Dec · 14 days", a: "Approve", r: "Send back", x: "Decline" };
  return (
    <div className="u-card bz-apr">
      <b>{L.t}</b>
      <small>{L.d}</small>
      <div className="bz-btns">
        <span className="ok">{L.a}</span>
        <span>{L.r}</span>
        <span className="no">{L.x}</span>
      </div>
    </div>
  );
};

/* kdp — HR documents in two languages */
const kdp: Ill = (lang) => {
  const L = lang === "ru" ? ["Предложение о работе", "Приказ о приёме", "Заявление на отпуск"] : ["Job offer", "Hiring order", "Leave request"];
  return (
    <div className="u-card bz-kdp">
      {L.map((x, i) => (
        <div key={i}>
          <b>{x}</b>
          <span>RU</span>
          <span>KZ</span>
        </div>
      ))}
    </div>
  );
};

/* corp — enterprise client: signing order of roles (docs) */
const corp: Ill = (lang) => {
  const L =
    lang === "ru"
      ? [
          ["Юрист", "ЮР"],
          ["Финансы", "ФН"],
          ["Директор", "ДР"],
        ]
      : [
          ["Legal", "LG"],
          ["Finance", "FN"],
          ["Director", "DR"],
        ];
  return (
    <div className="u-card">
      <ol className="u-tl">
        {L.map(([n, ini], k) => (
          <li key={k} style={vars({ "--k": k })}>
            <i className={`av a${k + 1}`}>{ini}</i>
            <div className="nm">
              <b>{n}</b>
            </div>
            <u className="ck"></u>
          </li>
        ))}
      </ol>
    </div>
  );
};

/* smb — small business sends a PDF for signature */
const smb: Ill = (lang) => {
  const L = lang === "ru" ? { f: "Договор.pdf", go: "Отправить на подпись", ok: "Отправлено" } : { f: "Contract.pdf", go: "Send for signature", ok: "Sent" };
  return (
    <div className="u-card u-sm">
      <div className="u-file2">
        <FileIcon ext="PDF" color="#E5484D" />
        <div>
          <b>{L.f}</b>
        </div>
      </div>
      <div className="u-btn">
        <span className="a">{L.go}</span>
        <span className="b">{`✓ ${L.ok}`}</span>
      </div>
    </div>
  );
};

/* hr — an offer signed with an e-signature */
const hr: Ill = (lang) => {
  const L = lang === "ru" ? { t: "Оффер", ok: "Подписано ЭЦП" } : { t: "Offer", ok: "E-signed" };
  return (
    <div className="u-card u-offer">
      <b className="u-ot">{L.t}</b>
      <div className="u-ln">
        <i></i>
        <i></i>
      </div>
      <div className="u-sig">
        <svg viewBox="0 0 120 36" aria-hidden="true">
          <path d="M4 26c10-14 18-20 22-16s-6 16 0 15 12-18 18-17-2 15 4 14 10-12 16-12 2 10 8 10 14-8 20-9 10 2 22-2" />
        </svg>
      </div>
      <em className="u-okp">{`✓ ${L.ok}`}</em>
    </div>
  );
};

/* cp — counterparty signs by link without signing up */
const cp: Ill = (lang) => {
  const L =
    lang === "ru"
      ? { nr: "Без регистрации", f: "Договор.pdf", from: "от ТОО «Компания»", btn: "Подписать ЭЦП", done: "Подписано" }
      : { nr: "No signup", f: "Contract.pdf", from: "from Company LLP", btn: "Sign with e-signature", done: "Signed" };
  return (
    <div className="u-card u-lk">
      <div className="lk-bar">
        <i></i>
        <i></i>
        <i></i>
        <span className="lk-u">
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <rect x="2.5" y="5.5" width="7" height="5" rx="1.2" />
            <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
          </svg>
          <span>/sign/d7f3a9…</span>
        </span>
      </div>
      <div className="lk-pg">
        <span className="lk-nr">{L.nr}</span>
        <div className="lk-doc">
          <div>
            <b>{L.f}</b>
            <small>{L.from}</small>
          </div>
        </div>
        <div className="lk-btn">
          <span className="a">{L.btn}</span>
          <span className="b">{`✓ ${L.done}`}</span>
          <span className="lk-cur">
            <svg viewBox="0 0 16 20">
              <path d="M1 1v15l4-4 3 7 3-1.4-3-6.6h6z" fill="#111" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};

export const audienceIllustrations: Record<string, Ill> = { adm, emp, apr, kdp, corp, smb, hr, cp };
