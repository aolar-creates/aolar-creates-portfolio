/*
  Live agent chat (PA) scripts — 1:1 port of the original paPmtItems / paAgentItems.
  Pure data: chat items for paBuild (src/components/pa-chat/pa-phone.tsx); cards are PaNode trees.
*/
import { PAI, type PaIconName } from "./icons";
import { h, svg, type PaNode } from "./nodes";

/** Item of a chat script. Fields are checked in the original paBuild order (first match wins). */
export interface PaItem {
  /** Explicit data-k of the item (default: k0, k1…). */
  k?: string;
  /** Start screen: greeting + suggestion cards [icon, text]. */
  start?: { t: string; s: [PaIconName, string][] };
  /** Chapter marker. */
  chap?: number;
  /** Notes document shown in the full-screen note view. */
  note?: PaNode;
  /** Tap the item `nopen` and open the note view. */
  nopen?: string;
  /** Scroll the note view to y (px). */
  nscroll?: number;
  /** Close the note view. */
  nclose?: number;
  wait?: number;
  toast?: string;
  tap?: string;
  /** Add class [1] to the item with data-k [0]. */
  cls?: [string, string];
  /** User message ("" = image only). */
  u?: string;
  /** Attachment of a user message. */
  img?: PaNode;
  /** Suggestion index tapped before the message. */
  sug?: number;
  /** Message appears without typing. */
  direct?: boolean;
  /** "Checked N sources" row. */
  src?: string;
  /** Agent text, `**bold**` allowed; streamed word by word. */
  b?: string;
  /** Typing dots duration (ms). */
  dots?: number;
  /** Divider label. */
  div?: string;
  /** Reply chips; `pick` = index tapped by the script. */
  chips?: string[];
  pick?: number;
  /** Card markup. */
  html?: PaNode;
  /** Extra class of the card item. */
  c?: string;
  /** Run the count-up of [data-n] numbers in the card. */
  count?: number;
  /** Pause after the item (ms). */
  w?: number;
}

const CHEV = `<svg class="pa-chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`;
const ic = (name: PaIconName) => svg(PAI[name]);

// ---- cards shared by scripts ----
const paPill = (t: string, c: string) => h("em", { class: `pa-pill ${c.split(" ").map((x) => "pa-" + x).join(" ")}` }, t);
const paAvs = (arr: string[], more?: number) =>
  h("span", { class: "pa-avs" }, ...arr.map((x) => h("i", null, x)), ...(more ? [h("i", { class: "pa-avm" }, `+${more}`)] : []));
const paSt = (t: string, c: string) => h("span", { class: `pa-s2 pa-s-${c}` }, h("i"), t);
const PA_AVC: Record<string, string> = { АК: "y", ДС: "p", ЕН: "b", МБ: "g", ТМ: "b", НБ: "g", АС: "p", AK: "y", DS: "p", YN: "b", MB: "g", TM: "b", NB: "g", AS: "p" };
const paAva = (x: string) => h("i", { class: `pa-ava pa-av-${PA_AVC[x] || "b"}` }, x);
const paField = (k: string, v: PaNode, extra: PaNode = "", cls = "") => h("div", { class: cls }, h("small", null, k), h("b", null, v), extra);

const paProjCard = (R: boolean, name: string, pct: number, pill: string) =>
  h("div", { class: "pa-card pa-app" },
    h("div", { class: "pa-crumb" }, paSt(pill, "red"), h("span", null, R ? "Проект" : "Project")),
    h("h5", null, name),
    h("div", { class: "pa-fl" },
      paField(R ? "Прогресс" : "Progress", h("span", { "data-n": pct, "data-u": "%" }, "0%"), h("s", null, h("u", { style: `--w:${pct}%` })), "pa-w"),
      paField(R ? "Срок" : "Due", R ? "4 дек" : "Dec 4", h("em", { class: "pa-red" }, R ? "осталось 3 дня" : "3 days left")),
      paField(R ? "Задачи" : "Tasks", R ? "8 из 12" : "8 of 12", h("em", null, R ? "2 заблокированы" : "2 blocked"))),
    h("div", { class: "pa-ft2" },
      h("span", { class: "pa-avs2" }, ...["ЕН", "МБ", "АС", "ДС"].map(paAva)),
      h("small", null, R ? "4 участника" : "4 members"),
      h("a", null, R ? "Открыть" : "Open", svg(CHEV))));

const paOpts = (R: boolean, k: string): PaNode => [
  h("h6", null, R ? "Что можно сделать" : "What we can do"),
  h("div", { class: "pa-card pa-list" },
    ...(R
      ? [["Эскалировать", "Написать Нурлану из закупок и поставщику"], ["Взять мебель у второго поставщика", "Доставка за 2 дня, дороже на 6%"], ["Сдвинуть переезд", "На 11 декабря"]]
      : [["Escalate", "Message Nurlan in purchasing and the supplier"], ["Use the second supplier", "2-day delivery, 6% more expensive"], ["Move the relocation", "To December 11"]]
    ).map((o, i) => h("div", { class: "pa-lr", "data-k": `${k}${i}`, style: `--i:${i}` }, h("span", null, h("b", null, o[0]), h("small", null, o[1])), svg(CHEV)))),
];

const paSent = (R: boolean) =>
  h("div", { class: "pa-card pa-msg" },
    h("div", { class: "pa-mh" },
      paAva(R ? "НБ" : "NB"),
      h("span", null, h("b", null, R ? "Нурлан Бекенов" : "Nurlan Bekenov"), h("small", null, R ? "Закупки · личные сообщения" : "Purchasing · direct message")),
      paSt(R ? "Доставлено" : "Delivered", "green")),
    h("p", null, R ? "Мебель для офиса: поставщик молчит 4 дня, переезд под угрозой. Нужно подтверждение доставки до среды." : "Office furniture: the supplier has been silent for 4 days, the move is at risk. We need delivery confirmed by Wednesday."));

const paRisk = (R: boolean): PaItem[] => [
  { div: R ? "Сегодня · 09:00 · агент написал сам" : "Today · 09:00 · the agent wrote first" },
  { html: h("div", { class: "pa-al pa-r" }, ic("late"), h("p", null, ...(R ? ["Переезд в новый офис может сдвинуться на ", h("b", null, "11 декабря"), "."] : ["The move to the new office may slip to ", h("b", null, "December 11"), "."]))), c: "pa-drop", w: 700 },
  { b: R ? "Поставщик мебели не отвечает **4 дня**. Если подтверждения не будет до среды, сборка начнётся 9-го вместо 5-го — и переезд уедет на неделю." : "The furniture supplier hasn’t answered for **4 days**. Without confirmation by Wednesday, assembly starts on the 9th instead of the 5th — and the move slips a week." },
];

// meeting card (Darvis)
const paEvent = (R: boolean) =>
  h("div", { class: "pa-ev" },
    h("div", { class: "pa-evd" }, h("small", null, R ? "СР" : "WED"), h("b", null, "3"), h("small", null, R ? "дек" : "Dec")),
    h("div", { class: "pa-evb" },
      h("div", { class: "pa-evt" }, h("b", null, R ? "Еженедельная планёрка" : "Weekly team meeting"), paPill(R ? "перенесено" : "moved", "g")),
      h("p", { class: "pa-evtm" }, ic("clock"), h("del", null, "15:00–15:30"), h("span", null, "→"), h("b", null, "16:00–16:30")),
      h("p", { class: "pa-evm" }, ic("pin"), R ? "Переговорная «Алатау»" : "Meeting room “Alatau”"),
      h("div", { class: "pa-evf" }, paAvs(["АС", "ЕН", "ДС"], 4), h("small", null, R ? "Только эта встреча · серия без изменений" : "This meeting only · series unchanged"))));

const paRemind = (R: boolean) =>
  h("div", { class: "pa-card pa-row" },
    h("i", { class: "pa-ci pa-cbig" }, ic("bell")),
    h("span", null, h("b", null, R ? "Напоминание · 15:50" : "Reminder · 3:50 PM"), h("small", null, R ? "Планёрка в 16:00, сразу после — бухгалтерия" : "Team meeting at 4 PM, accounting right after")));

// task cards (Task agent)
const FLAG_RED = `<svg viewBox="0 0 24 24" width="16" height="16" fill="#E5484D"><path d="M5 21V4.5c0-.4.3-.7.6-.8C9 2.6 11 5.8 14.6 5c1.5-.3 2.8-.9 3.6-1.3.4-.2.8.1.8.5v9.4c0 .3-.2.6-.5.7-1 .5-2.4 1.1-3.9 1.4C11 16.4 9 13.3 6.6 14.1V21H5Z"/></svg>`;
const paTask = (crumb: string, title: string, st: string, stc: string, due: string, sub: string, av: string, flag: boolean) =>
  h("div", { class: "pa-trow" },
    h("i", { class: "pa-rc0" }),
    h("div", null,
      h("p", { class: "pa-tcr" }, ic("check"), crumb),
      h("b", null, title),
      h("p", null, paSt(st, stc), h("span", { class: flag ? "pa-red" : "" }, due), ...(sub ? [h("span", null, `↳ ${sub}`)] : []))),
    h("span", { class: "pa-tr" }, ...(flag ? [svg(FLAG_RED)] : []), paAva(av)));

const SPARK13 = `<svg viewBox="0 0 24 24" width="13" height="13"><path d="M12 1.8c.5 4.9 2.6 8.9 10.2 10.2-7.6 1.3-9.7 5.3-10.2 10.2-.5-4.9-2.6-8.9-10.2-10.2C9.4 10.7 11.5 6.7 12 1.8z" fill="currentColor"/></svg>`;
const BAG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="7" width="17" height="13" rx="2.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/></svg>`;

const paBrief = (R: boolean): PaNode => {
  const sec = (e: string, hd: string, body: PaNode) => h("section", null, h("h3", null, h("span", null, e), hd), body);
  const rows = (head: string[], list: string[][]) =>
    h("div", { class: "pa-ntb" },
      h("div", { class: "pa-nth" }, ...head.map((x) => h("span", null, x))),
      ...list.map((r) => h("div", null, ...r.map((x, i) => (i ? h("span", null, x) : h("b", null, x))))));
  return [
    h("span", { class: "pa-ntag" }, svg(BAG), R ? "Кофейня на Абая" : "Coffee shop on Abay"),
    h("h2", null, R ? "Бриф — Кофейня на Абая" : "Brief — Coffee shop on Abay"),
    h("div", { class: "pa-nmeta" }, paAva(R ? "ДС" : "DS"), h("span", null, R ? "Дина" : "Dina"), h("em", null, svg(SPARK13), R ? "Создал PMT Agent" : "Generated by PMT Agent"), h("small", null, R ? "сегодня, 10:42" : "today, 10:42")),
    sec("📌", R ? "О проекте" : "About", h("p", null,
      h("b", null, R ? "Название:" : "Name:"), ` ${R ? "Кофейня на Абая" : "Coffee shop on Abay"}`, h("br"),
      h("b", null, R ? "Дата открытия:" : "Opening date:"), ` ${R ? "1 февраля 2027" : "February 1, 2027"}`, h("br"),
      h("b", null, R ? "Статус:" : "Status:"), ` ${R ? "Черновик" : "Draft"}`)),
    sec("🎯", R ? "Цели проекта" : "Project goals", h("ul", null, h("li", null, R ? "120 чеков в день к марту" : "120 receipts a day by March"), h("li", null, R ? "Окупаемость за 14 месяцев после открытия" : "Payback within 14 months of opening"))),
    sec("💰", R ? "Бюджет" : "Budget", h("p", null, R ? "Общий бюджет: 18 000 000 тенге" : "Total budget: 18,000,000 tenge")),
    sec("✅", R ? "Критерии успеха" : "Success criteria", rows(R ? ["Критерий", "Показатель", "Срок"] : ["Criterion", "Target", "When"], R ? [["Открытие", "В срок", "1 фев 2027"], ["Продажи", "120 чеков в день", "К марту"], ["Окупаемость", "Выход в плюс", "14 месяцев"], ["Бюджет", "Не превышен", "Весь проект"]] : [["Opening", "On time", "Feb 1, 2027"], ["Sales", "120 receipts a day", "By March"], ["Payback", "Break even", "14 months"], ["Budget", "Not exceeded", "Whole project"]])),
    sec("👥", R ? "Команда" : "Team", rows(R ? ["Роль", "Участник", "Зона"] : ["Role", "Member", "Area"], R ? [["Руководитель", "Дина", "Координация, бюджет"], ["Помещение и ремонт", "Ерлан", "Аренда, ремонт, интерьер"], ["Закупки", "Марат", "Оборудование, поставщики"], ["Маркетинг", "Айгерим", "Соцсети, открытие"]] : [["Lead", "Dina", "Coordination, budget"], ["Premises", "Yerlan", "Lease, renovation, interior"], ["Purchasing", "Marat", "Equipment, suppliers"], ["Marketing", "Aigerim", "Social, opening"]])),
    sec("🏁", R ? "Ключевые этапы" : "Key stages", h("ol", null, ...(R ? ["Подписание договора аренды", "Ремонт и интерьер", "Закупка оборудования", "Найм и обучение бариста", "Пробные смены", "Мягкое открытие", "Открытие — 1 февраля 2027"] : ["Sign the lease", "Renovation and interior", "Buy equipment", "Hire and train baristas", "Trial shifts", "Soft opening", "Opening — February 1, 2027"]).map((x) => h("li", null, x)))),
    sec("⚠️", R ? "Риски" : "Risks", h("ol", null, ...(R ? ["Поставка кофемашины — до 8 недель", "Высокая нагрузка на Ерлана (2 этапа)", "Сжатые сроки ремонта — 6 недель"] : ["Espresso machine delivery — up to 8 weeks", "Heavy load on Yerlan (2 stages)", "Tight renovation window — 6 weeks"]).map((x) => h("li", null, x)))),
  ];
};

const DOC20 = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7 2.5h6.6c.5 0 1 .2 1.4.6l4 4c.4.4.6.9.6 1.4V19.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Zm1.8 10.2v1.6h6.4v-1.6H8.8Zm0 3.4v1.6h4.4v-1.6H8.8Z"/></svg>`;

/** Projects case: one chat in 4 chapters (project agent). */
export const paPmtItems = (R: boolean): PaItem[] => [
  { chap: 0 },
  { start: { t: R ? "Проверим проекты?" : "Shall we check the projects?", s: R ? [["late", "Переезд в новый офис под угрозой. Что делать?"], ["search", "Как дела с ремонтом офиса?"], ["flag", "Создать проект на открытие кофейни"]] : [["late", "The office move is at risk. What now?"], ["search", "How is the office renovation going?"], ["flag", "Create a project to open a coffee shop"]] } },
  { note: paBrief(R) },
  { u: R ? "Хотим открыть вторую кофейню на Абая" : "We want to open a second coffee shop on Abay", sug: 2 },
  { dots: 700 },
  { b: R ? "Отличная идея. Чтобы собрать проект, уточню два момента: **к какой дате** открываемся и **какая главная цель**?" : "Great idea. To set it up, two questions: **by what date** do we open and **what’s the main goal**?" },
  { u: R ? "К 1 февраля. Цель — 120 чеков в день к марту, бюджет 18 млн ₸" : "By February 1. Goal — 120 receipts a day by March, budget 18M ₸" },
  { src: R ? "Посмотрел 3 источника" : "Checked 3 sources" },
  { b: R ? "Деталей хватает. Собрал бриф по образцу первой кофейни: цели, бюджет, критерии успеха, команда, этапы и риски. **Проект пока не создан** — загляните в бриф." : "That’s enough detail. I drafted a brief from your first coffee shop: goals, budget, success criteria, team, stages and risks. **The project isn’t created yet** — have a look at the brief." },
  { k: "brief", html: h("div", { class: "pa-card pa-doc" }, h("i", { class: "pa-doci" }, svg(DOC20)), h("span", null, h("b", null, R ? "Бриф — Кофейня на Абая" : "Brief — Coffee shop on Abay"), h("small", null, R ? "Заметки · 7 разделов" : "Notes · 7 sections")), svg(CHEV)), w: 900 },
  { nopen: "brief" }, { nscroll: 330 }, { nscroll: 760 }, { nscroll: 1180, w: 1800 }, { nclose: 1 },
  { chips: R ? ["Создать проект", "Изменить бриф"] : ["Create project", "Edit brief"], pick: 0 },
  { toast: R ? "Проект создан · 12 задач" : "Project created · 12 tasks" },
  { b: R ? "Готово: проект «Кофейня на Абая» создан, бриф закреплён в его заметках." : "Done: “Coffee shop on Abay” is created, and the brief is pinned to its notes." }, { wait: 1400 },
  { chap: 1 },
  { u: R ? "Как дела с ремонтом офиса?" : "How is the office renovation going?" },
  { src: R ? "Посмотрел 3 источника" : "Checked 3 sources" },
  { b: R ? "Ремонт идёт, но **срок под угрозой**: до переезда 3 рабочих дня, готово 68%. Главный риск — мебель, поставщик молчит с понедельника." : "It’s moving, but **the deadline is at risk**: 3 working days to the move, 68% done. The main risk is furniture — the supplier has been silent since Monday." },
  { html: paProjCard(R, R ? "Ремонт офиса" : "Office renovation", 68, R ? "под угрозой" : "at risk"), count: 1, w: 1100 },
  { html: [h("h6", null, R ? "Риски" : "Risks"), h("ul", { class: "pa-ul" }, ...(R
    ? [[h("b", null, "Мебель"), " — поставщик обещал подтвердить доставку в понедельник, ответа нет. Блокирует 2 задачи."], [h("b", null, "Электрика"), " — готово 2 помещения из 5, срок пятница."]]
    : [[h("b", null, "Furniture"), " — the supplier promised to confirm delivery on Monday, no answer. Blocks 2 tasks."], [h("b", null, "Wiring"), " — 2 of 5 rooms done, due Friday."]]
  ).map((x, i) => h("li", { style: `--i:${i}` }, ...x)))], w: 2200 },
  { chap: 2 },
  ...paRisk(R),
  { html: h("div", { class: "pa-card pa-app" },
    h("div", { class: "pa-crumb" }, paSt(R ? "+7 дней" : "+7 days", "red"), h("span", null, R ? "Прогноз переезда" : "Move forecast")),
    h("div", { class: "pa-fl" },
      paField(R ? "План" : "Plan", R ? "4 декабря" : "December 4", h("em", null, R ? "сборка мебели 5-го" : "assembly on the 5th")),
      paField(R ? "Прогноз" : "Forecast", h("span", { class: "pa-red" }, R ? "11 декабря" : "December 11"), h("em", null, R ? "сборка 9-го" : "assembly on the 9th"))),
    h("div", { class: "pa-why" }, h("small", null, R ? "Почему" : "Why"), h("span", null, R ? "Нет подтверждения доставки мебели · 4 дня" : "No furniture delivery confirmation · 4 days"))), w: 1300 },
  { html: paOpts(R, "opt"), w: 2000 },
  { chap: 3 },
  { u: R ? "Давай эскалируем — напиши Нурлану и поставщику" : "Let’s escalate — message Nurlan and the supplier" }, { cls: ["opt0", "pa-sel"] },
  { dots: 900 },
  { b: R ? "Написал Нурлану из закупок и поставщику. Как только подтвердят доставку — пересчитаю прогноз." : "Messaged Nurlan in purchasing and the supplier. As soon as delivery is confirmed, I’ll recalculate the forecast." },
  { html: paSent(R), w: 600 }, { toast: R ? "Эскалация отправлена" : "Escalation sent" }, { wait: 1200 },
];

/** AI landing: one flow per agent (0 Darvis, 1 tasks, 2 reports, 3 expenses, 4 projects). */
export const paAgentItems = (R: boolean, k: number): PaItem[] => [
  (): PaItem[] => [
    { start: { t: R ? "Ну что, поработаем?" : "Ready to get to work?", s: R ? [["star", "Отчёт для банка — до 18:00. Разобрать мой день"], ["warn", "Поставщик мебели молчит 4 дня. Что делать?"], ["rec", "Оформить чек за обед"]] : [["star", "The bank report is due at 6 PM. Sort out my day"], ["warn", "The furniture supplier has been silent for 4 days. What now?"], ["rec", "File the lunch receipt"]] } },
    { u: R ? "Перенеси нашу еженедельную на 16:00" : "Move our weekly to 4 PM" },
    { src: R ? "Посмотрел календарь" : "Checked the calendar" },
    { b: R ? "Это серия встреч. Перенести **одну встречу** или **всю серию**?" : "It’s a recurring meeting. Move **just this one** or **the whole series**?" },
    { chips: R ? ["Только эту", "Всю серию"] : ["Just this one", "Whole series"], pick: 0 },
    { u: R ? "Только эту" : "Just this one", direct: true },
    { b: R ? "Готово, перенёс только эту встречу — участники получат обновлённое приглашение." : "Done — moved just this meeting. Attendees will get an updated invite." },
    { html: paEvent(R), w: 1500 },
    { u: R ? "Спасибо!" : "Thanks!" },
    { dots: 700 },
    { b: R ? "Пожалуйста! Кстати, сразу после планёрки, в 16:30, у вас встреча с бухгалтерией — будет впритык. Напомнить за 10 минут?" : "You’re welcome! By the way, right after it, at 4:30, you meet accounting — it’ll be tight. Remind you 10 minutes before?" },
    { chips: R ? ["Да, напомни", "Не нужно"] : ["Yes, remind me", "No need"], pick: 0 },
    { b: R ? "Напомню в 15:50. Хорошего дня!" : "I’ll remind you at 3:50. Have a good day!" },
    { html: paRemind(R), w: 1200 },
  ],
  (): PaItem[] => [
    { u: R ? "Что у меня сегодня?" : "What’s on for me today?" },
    { src: R ? "Посмотрел 2 источника" : "Checked 2 sources" },
    { b: R ? "Сегодня **6 задач и 3 встречи**. Окно для спокойной работы — **11:00–13:00**." : "Today: **6 tasks and 3 meetings**. A quiet window for focus — **11:00–13:00**." },
    { html: h("div", { class: "pa-tiles" },
      h("div", null, h("b", { "data-n": "6" }, "0"), h("small", null, R ? "задач" : "tasks")),
      h("div", { class: "pa-r" }, h("b", { "data-n": "2" }, "0"), h("small", null, R ? "горят" : "urgent")),
      h("div", null, h("b", { "data-n": "3" }, "0"), h("small", null, R ? "встречи" : "meetings"))), count: 1, w: 700 },
    { html: [h("h6", null, R ? "Горит сегодня" : "Due today"), h("div", { class: "pa-tasks" },
      paTask(R ? "Финансы" : "Finance", R ? "Отчёт для банка" : "Bank report", R ? "В работе" : "In progress", "blue", R ? "сегодня, 18:00" : "today, 6 PM", "2/4", R ? "ДС" : "DS", true),
      paTask(R ? "Аренда" : "Lease", R ? "Согласовать договор аренды" : "Approve the lease agreement", R ? "На проверке" : "In review", "yellow", R ? "вчера" : "yesterday", "", R ? "ТМ" : "TM", false))], w: 1500 },
    { html: [h("h6", null, R ? "Подготовил заранее" : "Prepared in advance"), h("div", { class: "pa-card pa-dr" },
      h("b", null, R ? "Ответ Тимуру по договору аренды" : "Reply to Timur on the lease"),
      h("blockquote", null, R ? "«Тимур, внесла 3 правки из 4. По сроку оплаты давай решим на планёрке в среду»" : "“Timur, I made 3 of the 4 edits. Let’s settle the payment date at Wednesday’s meeting”"))], w: 1600 },
    { u: R ? "Отправь ответ Тимуру" : "Send the reply to Timur" },
    { dots: 800 },
    { b: R ? "Отправил Тимуру и отметил задачу «Договор аренды» как ждущую его ответа." : "Sent to Timur and marked “Lease agreement” as waiting on his reply." }, { toast: R ? "Сообщение отправлено" : "Message sent" }, { wait: 500 },
    { b: R ? "Теперь отчёт для банка: до дедлайна 4 часа, готово 57%. Поставить фокус-блок 11:00–13:00, чтобы никто не занял это время?" : "Now the bank report: 4 hours to the deadline, 57% done. Block 11:00–13:00 for focus so nobody books it?" },
    { chips: R ? ["Поставь", "Не нужно"] : ["Block it", "No need"], pick: 0 },
    { html: h("div", { class: "pa-card pa-row" },
      h("i", { class: "pa-ci pa-cbig" }, ic("cal")),
      h("span", null, h("b", null, R ? "Фокус: отчёт для банка" : "Focus: bank report"), h("small", null, R ? "Сегодня · 11:00–13:00 · вы заняты" : "Today · 11:00–13:00 · busy")),
      paPill(R ? "в календаре" : "booked", "g")), w: 1100 },
    { u: R ? "Отлично" : "Great" },
  ],
  (): PaItem[] => [
    { u: R ? "Сколько времени команда потратила на проекты в ноябре?" : "How much time did the team spend on projects in November?" },
    { src: R ? "Посмотрел 3 источника" : "Checked 3 sources" },
    { b: R ? "В ноябре команда отработала **1 012 часов**. Больше всего ушло на **открытие кофейни — 38%**." : "In November the team logged **1,012 hours**. Most went to **the coffee shop opening — 38%**." },
    { html: h("div", { class: "pa-tiles" },
      h("div", null, h("b", { "data-n": "1012", "data-u": R ? " ч" : " h" }, "0"), h("small", null, R ? "всего" : "total")),
      h("div", null, h("b", { "data-n": "6" }, "0"), h("small", null, R ? "человек" : "people")),
      h("div", null, h("b", { "data-n": "96", "data-u": "%" }, "0"), h("small", null, R ? "таймшитов" : "timesheets"))), count: 1, w: 700 },
    { html: [h("h6", null, R ? "По проектам" : "By project"), h("div", { class: "pa-card pa-hb" },
      ...(R ? [["Открытие кофейни", 384], ["Ремонт офиса", 246], ["Закупки", 160], ["Поддержка клиентов", 138], ["Без проекта", 84]] as const : [["Coffee shop opening", 384], ["Office renovation", 246], ["Purchasing", 160], ["Customer support", 138], ["No project", 84]] as const)
        .map((p, i) => h("div", { style: `--i:${i}` }, h("span", null, p[0]), h("b", null, `${p[1]} ${R ? "ч" : "h"}`), h("s", null, h("u", { class: i === 4 ? "pa-a" : "", style: `--w:${Math.round(p[1] / 384 * 100)}%` })))))], count: 1, w: 1800 },
    { u: R ? "Разбей по людям" : "Split it by people" },
    { src: R ? "Посмотрел таймшиты" : "Checked the timesheets" },
    { b: R ? "Вот по людям. Больше всех — у **Айгерим, 212 ч**, почти всё на открытии кофейни. У Тимура часть часов без проекта." : "Here it is by people. **Aigerim leads with 212 h**, nearly all on the coffee shop. Some of Timur’s hours have no project." },
    { html: h("div", { class: "pa-card pa-ppl" },
      ...(R ? [["АК", "Айгерим", "Открытие кофейни", 212], ["ЕН", "Ерлан", "Ремонт офиса", 198], ["ДС", "Дина", "Открытие кофейни", 176], ["МБ", "Марат", "Закупки", 164], ["СА", "Салтанат", "Поддержка клиентов", 142], ["ТМ", "Тимур", "Без проекта · 48 ч", 120]] as const : [["AK", "Aigerim", "Coffee shop opening", 212], ["YN", "Yerlan", "Office renovation", 198], ["DS", "Dina", "Coffee shop opening", 176], ["MB", "Marat", "Purchasing", 164], ["SA", "Saltanat", "Customer support", 142], ["TM", "Timur", "No project · 48 h", 120]] as const)
        .map((p, i) => h("div", { style: `--i:${i}` }, h("i", null, p[0]), h("span", null, h("b", null, p[1]), h("small", { class: i === 5 ? "pa-a" : "" }, p[2])), h("em", null, `${p[3]} ${R ? "ч" : "h"}`), h("s", null, h("u", { style: `--w:${Math.round(p[3] / 212 * 100)}%` }))))), count: 1, w: 1900 },
    { u: R ? "Отправь это руководителю" : "Send this to my manager" },
    { dots: 700 },
    { b: R ? "Отправил Марату — с двумя срезами: по проектам и по людям." : "Sent to Marat — with both views: by project and by people." }, { toast: R ? "Отчёт отправлен" : "Report sent" }, { wait: 600 },
  ],
  (): PaItem[] => [
    { u: R ? "Такси до аэропорта" : "Taxi to the airport", direct: true, img: h("div", { class: "pa-rc" },
      h("b", null, R ? "ТАКСИ" : "TAXI"), h("small", null, "29.11 · 05:42"),
      h("p", null, h("span", null, R ? "Дом → Аэропорт" : "Home → Airport"), h("span", null, "10 900")),
      h("p", null, h("span", null, R ? "Ночной тариф" : "Night rate"), h("span", null, "1 100")),
      h("p", null, h("span", null, R ? "Ожидание" : "Waiting"), h("span", null, "400")),
      h("p", { class: "pa-t" }, h("span", null, R ? "ИТОГО" : "TOTAL"), h("span", null, "12 400 ₸")),
      h("i", { class: "pa-qr" })) },
    { src: R ? "Посмотрел 2 источника" : "Checked 2 sources" },
    { html: h("div", { class: "pa-al pa-a" }, ic("warn"), h("p", null, ...(R ? ["Сумма ", h("b", null, "12 400 ₸"), " выше лимита на такси — 8 000 ₸."] : [h("b", null, "12,400 ₸"), " is above the taxi limit of 8,000 ₸."]))), c: "pa-drop", w: 700 },
    { b: R ? "Но в политике есть исключение: **поездки в аэропорт до 6 утра**. Ваш рейс был в 06:10 — я написал пояснение." : "But the policy has an exception: **airport rides before 6 AM**. Your flight was at 06:10 — I wrote the explanation." },
    { chips: R ? ["Отправить с пояснением", "Изменить"] : ["Send with explanation", "Edit"], pick: 0 },
    { toast: R ? "Отправлено на согласование" : "Sent for approval" }, { wait: 900 },
    { u: R ? "Сколько я потратил на такси в ноябре?" : "How much did I spend on taxis in November?" },
    { src: R ? "Посмотрел расходы" : "Checked expenses" },
    { b: R ? "В ноябре — **4 поездки на 31 600 ₸**. Одна ждёт согласования." : "In November — **4 rides, 31,600 ₸**. One is awaiting approval." },
    { html: h("div", { class: "pa-card pa-exl" },
      ...(R ? [["29 ноя", "Дом → Аэропорт", "12 400", "на согласовании"], ["21 ноя", "Офис → Банк", "7 200", ""], ["14 ноя", "Офис → Склад", "6 800", ""], ["6 ноя", "Офис → Нотариус", "5 200", ""]] : [["Nov 29", "Home → Airport", "12,400", "awaiting approval"], ["Nov 21", "Office → Bank", "7,200", ""], ["Nov 14", "Office → Warehouse", "6,800", ""], ["Nov 6", "Office → Notary", "5,200", ""]])
        .map((x, i) => h("div", { style: `--i:${i}` }, h("i", { class: "pa-ci" }, ic("car")), h("span", null, h("b", null, x[1]), h("small", null, x[0], ...(x[3] ? [" · ", h("em", null, x[3])] : []))), h("b", null, `${x[2]} ₸`))),
      h("p", { class: "pa-ext" }, h("span", null, R ? "Итого" : "Total"), h("b", null, "31 600 ₸"))), w: 1700 },
    { u: R ? "Спасибо" : "Thanks" },
    { dots: 600 },
    { b: R ? "Обращайтесь! Чеки за декабрь можно присылать прямо сюда — фото или одним сообщением." : "Anytime! Send December receipts right here — a photo or one message is enough." },
  ],
  (): PaItem[] => [
    ...paRisk(R),
    { html: paProjCard(R, R ? "Ремонт офиса" : "Office renovation", 68, R ? "под угрозой" : "at risk"), count: 1, w: 1100 },
    { html: paOpts(R, "opt"), w: 1700 },
    { u: R ? "Эскалируй, пожалуйста" : "Escalate, please" }, { cls: ["opt0", "pa-sel"] },
    { dots: 800 },
    { b: R ? "Написал Нурлану из закупок и поставщику." : "Messaged Nurlan in purchasing and the supplier." },
    { html: paSent(R), w: 900 },
    { u: R ? "Спасибо, держи в курсе" : "Thanks, keep me posted" },
    { dots: 600 },
    { b: R ? "Конечно. Как поставщик ответит — пересчитаю срок переезда и сразу напишу." : "Sure. Once the supplier answers, I’ll recalculate the move date and let you know right away." },
  ],
][k]();

/** Chat header per agent: [unused, ru title, en title]. */
export const PA_HD: [string, string, string][] = [["", "Darvis", "Darvis"], ["", "Task Agent", "Task Agent"], ["", "Report Agent", "Report Agent"], ["", "Expense Agent", "Expense Agent"], ["", "Агент по проекту", "Project agent"]];
