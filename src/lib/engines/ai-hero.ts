/*
  AI landing hero (renderAiLanding, app.js 1612–1676):
  - two canvases draw a 64-ray "tunnel" converging on the phone; fine streaks
    flow in from the left and out to the right (RAF, paused off-screen);
  - small request chips fly in along tilted lanes, slip behind the phone, and
    the same lane continues on the right as the finished result card (WAAPI).
  Reduced motion: one static frame, no fly loop (as in the original).
*/
import type { Locale } from "@/lib/i18n";

type Ic = "chat" | "doc" | "users" | "cal" | "list" | "chart" | "coin" | "flag" | "sun";

const IC: Record<Ic, string> = {
  chat: '<path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.6A8.5 8.5 0 1 1 21 12Z"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1 3 2.3c0 3-6 1.7-6 4.9 0 1.4 1.3 2.3 3 2.3s3-1 3-2.5M12 5v2M12 17v2"/>',
  flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
};
const ic = (k: Ic) =>
  `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const esc = (s: string) => s.replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m] as string);

/* Mock result cards. Parts: [kicker, title, ...blocks]. */
type Row = [string, string, string];
type Block = { sub: string } | { subHtml: [string, string] } | { row: Row } | { seg: [string, string] } | { bars: true } | { tags: [string, string] } | { ok: string };
interface Scene {
  in: [Ic, string][];
  out: [string, string, ...Block[]][];
}

const SCN: Record<Locale, Scene[]> = {
  ru: [
    {
      in: [["chat", "Заведи ремонт офиса к марту"], ["doc", "План работ.docx"], ["users", "Анна, Илья, Марк"]],
      out: [
        ["Проект создан", "Ремонт офиса", { sub: "до марта · 3 этапа" }, { row: ["Этапы и первые задачи", "", "#FF9F0A"] }, { row: ["Команда приглашена", "", "#30D158"] }],
        ["Агент задач", "19 задач из файла", { row: ["Согласовать смету", "25 ноя", "#FF453A"] }, { row: ["Заказать материалы", "2 дек", "#FF9F0A"] }],
        ["Исполнители", "Назначены по задачам", { sub: "сроки — из документа" }],
      ],
    },
    {
      in: [["cal", "Перенеси еженедельную на 16:00"], ["list", "Запись встречи"], ["chart", "Продажи.xlsx"]],
      out: [
        ["Встреча", "Еженедельная", { subHtml: ["15:00", " → 16:00 · среда"] }, { seg: ["Только эту", "Всю серию"] }],
        ["Протокол готов", "Встреча с подрядчиком", { row: ["Обновить смету", "Анна", "#3E8EEA"] }, { row: ["Согласовать сроки", "Илья", "#3E8EEA"] }],
        ["Дашборд под вопрос", "Продажи за неделю", { bars: true }, { tags: ["Инсайты", "Проблемы"] }],
      ],
    },
    {
      in: [["coin", "Чек.jpg"], ["flag", "Запуск рассылки"], ["sun", "Доброе утро"]],
      out: [
        ["Агент расходов", "Такси · расход", { sub: "дублей нет · сумма проверена" }, { ok: "Сохранено" }],
        ["Красная зона", "Запуск рассылки", { sub: "осталось 20% времени" }, { row: ["Эскалация автору", "сейчас", "#FF453A"] }],
        ["Агент задач", "План на день", { sub: "3 задачи · фокус дня" }, { row: ["Отчёт для клиента", "завтра", "#3E8EEA"] }],
      ],
    },
  ],
  en: [
    {
      in: [["chat", "Office renovation by March"], ["doc", "Work plan.docx"], ["users", "Anna, Ilya, Mark"]],
      out: [
        ["Project created", "Office renovation", { sub: "due March · 3 stages" }, { row: ["Stages and first tasks", "", "#FF9F0A"] }, { row: ["Team invited", "", "#30D158"] }],
        ["Tasks agent", "19 tasks from a file", { row: ["Approve the estimate", "Nov 25", "#FF453A"] }, { row: ["Order materials", "Dec 2", "#FF9F0A"] }],
        ["Owners", "Assigned per task", { sub: "due dates from the document" }],
      ],
    },
    {
      in: [["cal", "Move the weekly to 4 PM"], ["list", "Meeting recording"], ["chart", "Sales.xlsx"]],
      out: [
        ["Meeting", "Weekly", { subHtml: ["3 PM", " → 4 PM · Wednesday"] }, { seg: ["Just this one", "Series"] }],
        ["Minutes ready", "Call with the contractor", { row: ["Update the estimate", "Anna", "#3E8EEA"] }, { row: ["Agree on deadlines", "Ilya", "#3E8EEA"] }],
        ["Dashboard for the question", "Weekly sales", { bars: true }, { tags: ["Insights", "Issues"] }],
      ],
    },
    {
      in: [["coin", "Receipt.jpg"], ["flag", "Newsletter launch"], ["sun", "Good morning"]],
      out: [
        ["Expenses agent", "Taxi · expense", { sub: "no duplicates · amount checked" }, { ok: "Saved" }],
        ["Red zone", "Newsletter launch", { sub: "20% of time left" }, { row: ["Escalated to the author", "now", "#FF453A"] }],
        ["Tasks agent", "Plan for the day", { sub: "3 tasks · focus of the day" }, { row: ["Client report", "tomorrow", "#3E8EEA"] }],
      ],
    },
  ],
};

const block = (b: Block) => {
  if ("sub" in b) return `<small class="x-os">${esc(b.sub)}</small>`;
  if ("subHtml" in b) return `<small class="x-os"><s>${esc(b.subHtml[0])}</s>${esc(b.subHtml[1])}</small>`;
  if ("row" in b) {
    const [a, sub, col] = b.row;
    return `<div class="x-or"><i style="background:${col}"></i><span><b>${esc(a)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span></div>`;
  }
  if ("seg" in b) return `<div class="x-oseg"><span class="on">${esc(b.seg[0])}</span><span>${esc(b.seg[1])}</span></div>`;
  if ("bars" in b) return `<div class="x-obars">${[40, 62, 48, 80, 66, 90].map((v) => `<i style="height:${v}%"></i>`).join("")}</div>`;
  if ("tags" in b) return `<div class="x-otags"><span>${esc(b.tags[0])}</span><span>${esc(b.tags[1])}</span></div>`;
  return `<div class="x-ook">${esc(b.ok)}</div>`;
};
const card = ([k, h, ...rest]: [string, string, ...Block[]]) =>
  `<div class="x-oc"><em>${esc(k)}</em><b class="x-oh">${esc(h)}</b>${rest.map(block).join("")}</div>`;

export function mountAiHero(hero: HTMLElement, lang: Locale, reduced: boolean): () => void {
  const cvB = hero.querySelector<HTMLCanvasElement>(".x-streams");
  const cvT = hero.querySelector<HTMLCanvasElement>(".x-threads");
  const fly = hero.querySelector<HTMLElement>(".x-fly");
  const ph = hero.querySelector<HTMLElement>(".x-phone .ph-dev");
  const cB = cvB?.getContext("2d");
  const cT = cvT?.getContext("2d");
  if (!cvB || !cvT || !fly || !ph || !cB || !cT) return () => {};

  const dpr = Math.min(2, devicePixelRatio || 1);
  let W = 0, H = 0, cx = 0, cy = 0, vis = true, raf = 0, alive = true;
  const t0 = performance.now();
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };
  const wait = (ms: number) => new Promise<void>((r) => later(r, ms));

  const fit = () => {
    const r = hero.getBoundingClientRect(), p = ph.getBoundingClientRect();
    W = r.width;
    H = r.height;
    [cvB, cvT].forEach((cv) => {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    });
    cB.setTransform(dpr, 0, 0, dpr, 0, 0);
    cT.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = p.left - r.left + p.width / 2;
    cy = p.top - r.top + 220;
    if (reduced) draw(0);
  };

  const RAYS = Array.from({ length: 64 }, (_, i) => {
    const side = i % 2 ? 1 : -1, u = ((i * 0.618) % 1) * 2 - 1;
    return { side, ye: u * 1.05, yc: u * 0.06, w: 18 + ((i * 37) % 30), sp: 0.06 + ((i * 13) % 10) / 120, ph: (i * 0.37) % 1, a: 0.35 + ((i * 7) % 10) / 25 };
  });
  const COLS = ["#9FC3EE", "#C3D3F0", "#B4C2EE", "#D2E2F6", "#94BCEB"];

  const draw = (tt: number) => {
    if (!W) return;
    const ex = (s: number) => (s < 0 ? -20 : W + 20);
    cB.clearRect(0, 0, W, H);
    RAYS.forEach((r, i) => {
      const x1 = ex(r.side), y1 = cy + r.ye * H * 0.55, y0 = cy + r.yc * H;
      const g = cB.createLinearGradient(cx, y0, x1, y1);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.25, COLS[i % COLS.length]);
      g.addColorStop(1, COLS[(i + 2) % COLS.length]);
      cB.strokeStyle = g;
      cB.lineWidth = r.w;
      cB.globalAlpha = 0.7;
      cB.beginPath();
      cB.moveTo(cx, y0);
      cB.lineTo(x1, y1);
      cB.stroke();
    });
    cT.clearRect(0, 0, W, H);
    cT.lineCap = "round";
    RAYS.forEach((r) => {
      const x1 = ex(r.side), y1 = cy + r.ye * H * 0.55, y0 = cy + r.yc * H;
      cT.strokeStyle = "rgba(255,255,255,.7)";
      cT.lineWidth = 0.8;
      cT.beginPath();
      cT.moveTo(cx, y0);
      cT.lineTo(x1, y1);
      cT.stroke();
      // moving streak: left side flows inward (toward the phone), right side flows outward
      let p = (tt * r.sp + r.ph) % 1;
      if (r.side < 0) p = 1 - p;
      const L = 0.14, a0 = Math.max(0, p - L / 2), a1 = Math.min(1, p + L / 2), fade = Math.sin(Math.PI * p);
      const xa = cx + (x1 - cx) * a0, ya = y0 + (y1 - y0) * a0, xb = cx + (x1 - cx) * a1, yb = y0 + (y1 - y0) * a1;
      const gg = cT.createLinearGradient(xa, ya, xb, yb);
      gg.addColorStop(0, "rgba(255,255,255,0)");
      gg.addColorStop(0.5, `rgba(255,255,255,${(r.a * fade).toFixed(3)})`);
      gg.addColorStop(1, "rgba(255,255,255,0)");
      cT.strokeStyle = gg;
      cT.lineWidth = 1.6;
      cT.beginPath();
      cT.moveTo(xa, ya);
      cT.lineTo(xb, yb);
      cT.stroke();
    });
  };
  const frame = (now: number) => {
    if (vis) draw((now - t0) / 1000);
    raf = requestAnimationFrame(frame);
  };

  const ro = new ResizeObserver(fit);
  ro.observe(hero);
  fit();
  const io = new IntersectionObserver((es) => (vis = es[0].isIntersecting), { rootMargin: "100px" });
  io.observe(hero);
  if (!reduced) raf = requestAnimationFrame(frame);

  // one request → one result: the small card travels along a straight tilted lane,
  // slips behind the phone, and the SAME lane continues on the other side as the finished card
  const LANES = [-0.12, 0.1, -0.03], GAP = 1900, D_IN = 2300, D_OUT = 3200;
  const anims = new Set<Animation>();
  const fire = (el: HTMLElement, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
    const a = el.animate(frames, { fill: "both", ...opts });
    anims.add(a);
    a.finished.then(
      () => el.remove(),
      () => el.remove(),
    ).finally(() => anims.delete(a));
  };
  let si = 0;
  const scenes = SCN[lang];
  const scene = () => {
    const S = scenes[si++ % scenes.length];
    S.in.forEach(([k, txt], i) => {
      const at = i * GAP, a = LANES[i] * H;
      const inp = document.createElement("div");
      inp.className = "x-chip2";
      inp.innerHTML = `<span>${ic(k)}</span><b>${esc(txt)}</b>`;
      fly.appendChild(inp);
      const out = document.createElement("div");
      out.className = "x-out";
      out.innerHTML = card(S.out[i]);
      fly.appendChild(out);
      const iw = inp.offsetWidth, ih = inp.offsetHeight, ow = out.offsetWidth, oh = out.offsetHeight;
      const x0 = -iw - 30, y0 = cy + a, slope = (cy - y0) / (cx - x0), x2 = W + 40, y2 = cy + slope * (x2 - cx);
      const ang = Math.max(-7, Math.min(7, (Math.atan(slope) * 180) / Math.PI));
      fire(
        inp,
        [
          { transform: `translate(${x0}px,${y0 - ih / 2}px) rotate(${ang}deg) scale(1)`, opacity: 0 },
          { opacity: 1, offset: 0.15 },
          { transform: `translate(${cx - iw / 2}px,${cy - ih / 2}px) rotate(${ang}deg) scale(.9)`, opacity: 1 },
        ],
        { duration: D_IN, delay: at, easing: "cubic-bezier(.35,0,.75,1)" },
      );
      later(() => {
        ph.classList.remove("ping");
        void ph.offsetWidth;
        ph.classList.add("ping");
      }, at + D_IN - 120);
      fire(
        out,
        [
          { transform: `translate(${cx - ow / 2}px,${cy - oh / 2}px) rotate(${ang}deg) scale(.55)`, opacity: 1 },
          {
            transform: `translate(${cx + (x2 - cx) * 0.42 - ow / 2}px,${cy + slope * (x2 - cx) * 0.42 - oh / 2}px) rotate(${ang}deg) scale(1)`,
            opacity: 1,
            offset: 0.5,
          },
          { transform: `translate(${x2}px,${y2 - oh / 2}px) rotate(${ang}deg) scale(1.04)`, opacity: 0 },
        ],
        { duration: D_OUT, delay: at + D_IN, easing: "cubic-bezier(.2,.55,.45,1)" },
      );
    });
  };
  const loop = async () => {
    while (alive) {
      if (vis && !document.hidden && W) {
        scene();
        await wait(3 * 1900 + 900);
      } else await wait(400);
    }
  };
  if (!reduced) later(loop, 500);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    timers.forEach((id) => clearTimeout(id));
    timers.clear();
    anims.forEach((a) => a.cancel());
    fly.replaceChildren();
  };
}
