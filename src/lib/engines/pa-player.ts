/*
  Live agent chats (PA engine) — TS port of the original IIFE.
  Plays the ops list that paBuild() wrote into `.pac[data-ops]` by mutating the
  server-rendered markup (hidden attrs, classes, textContent).
  Time advances in 40 ms ticks only while the phone is ≥25% visible and the tab
  is visible. Reduced motion → the final state of the chapter is shown at once.
*/
import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";

type Op = [string, (string | number)?, (string | number)?];

export interface PaPlayer {
  /** Estimated duration (ms) per chapter, and total. */
  dur: number[];
  total: number;
  onProg: ((elapsed: number) => void) | null;
  onChap: ((chapter: number) => void) | null;
  onEnd: (() => void) | null;
  play(ch?: number): Promise<void>;
  stop(): void;
  /** Reset to the start screen. */
  show0(): void;
  /** Stop and release timers / observers. */
  destroy(): void;
}

/** Cancellation of a superseded playback. */
const CANCEL = Symbol("pa-cancel");

const est = (o: Op, root: HTMLElement) => {
  const c = o[0];
  if (c === "start") return 1600; if (c === "nopen" || c === "nscroll" || c === "nclose") return 0; if (c === "tap") return 780; if (c === "send") return 780; if (c === "src") return 1150; if (c === "count") return 720; if (c === "pick") return 600; if (c === "wait") return Number(o[1]);
  if (c === "type") { const e = root.querySelector(`[data-k="${o[1]}"]`); return (e ? (e.textContent ?? "").trim().length : 20) * 26 + 250; }
  if (c === "stream") { const e = root.querySelector(`[data-k="${o[1]}"]`); return (e ? e.querySelectorAll(".w").length : 10) * 40; }
  return 0;
};

/** Player for one `.pac` phone. */
export function createPaPlayer(root: HTMLElement): PaPlayer {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const st = $(".pa-st")!, scr = $(".xc-scr")!, inn = $(".pa-in")!, log = $(".pa-log")!;
  const comp = $(".pa-cmp")!, ctx = $(".pa-ctx")!, fg = $(".pa-fg")!, tst = $(".pa-toast")!, startEl = $(".pa-start"), note = $(".pa-note"), nin = $(".pa-nin");
  const ops = JSON.parse(root.dataset.ops || "[]") as Op[];
  const q = (k: string | number | undefined) => root.querySelector<HTMLElement>(`[data-k="${k}"]`);

  const timers = new Set<number>();
  let toastT = 0, dead = false;
  const sleep = (ms: number) => new Promise<void>((r) => { const t = window.setTimeout(() => { timers.delete(t); r(); }, ms); timers.add(t); });

  let s = 1;
  const fit = () => { const w = scr.clientWidth, h = scr.clientHeight; if (!w) return; s = w / 390; st.style.setProperty("--s", String(s)); st.style.height = (h / s) + "px"; };
  const ro = new ResizeObserver(fit); ro.observe(scr); fit();

  let tok = 0, vis = false, el = 0;
  // chapters: op index of each ["chap", i] and estimated duration
  const chs: number[] = [], dur: number[] = []; let cc = -1;
  ops.forEach((o, i) => { if (o[0] === "chap") { cc = Number(o[1]); chs[cc] = i; dur[cc] = 0; } else { if (cc < 0) { cc = 0; chs[0] = 0; dur[0] = 0; } dur[cc] += est(o, root); } });
  if (!chs.length) { chs[0] = 0; dur[0] = 0; }
  dur[dur.length - 1] += 2200;

  const P: PaPlayer = {
    dur, total: dur.reduce((a, b) => a + b, 0),
    onProg: null, onChap: null, onEnd: null,
    play: async () => {}, stop: () => {}, show0: () => {}, destroy: () => {},
  };

  const W = async (ms: number, my: number) => {
    let left = ms;
    while (left > 0) {
      if (my !== tok) throw CANCEL;
      await sleep(40);
      if (vis && !document.hidden) { left -= 40; el += 40; P.onProg?.(el); }
    }
    if (my !== tok) throw CANCEL;
  };
  const scroll = (inst?: boolean) => { const y = Math.max(0, inn.scrollHeight - log.clientHeight); inn.classList.toggle("pa-ns", !!inst); inn.style.transform = `translateY(${-y}px)`; };
  const show = (k: string | number | undefined, inst?: boolean) => {
    const e = q(k); if (!e) return null;
    e.hidden = false; e.classList.remove("pa-in1");
    if (!inst) { void e.offsetWidth; e.classList.add("pa-in1"); } else e.classList.add("pa-i0");
    scroll(inst); return e;
  };
  const fmt = (n: HTMLElement, p: number) => { const v = +(n.dataset.n ?? 0) * p; return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (n.dataset.u || ""); };
  const reset = () => {
    root.querySelectorAll<HTMLElement>(".pa-it").forEach((e) => {
      e.hidden = true; e.classList.remove("pa-in1", "pa-i0", "pa-fin", "pa-go", "pa-okk");
      e.querySelectorAll(".pa-on,.pa-pk,.pa-ld,.pa-prs,.pa-sel").forEach((x) => x.classList.remove("pa-on", "pa-pk", "pa-ld", "pa-prs", "pa-sel"));
    });
    if (startEl) { startEl.hidden = false; startEl.classList.remove("pa-go", "pa-out"); }
    ctx.textContent = ""; comp.classList.remove("pa-ty"); tst.classList.remove("pa-on"); fg.className = "pa-fg";
    if (note && nin) { note.classList.remove("pa-on"); nin.style.transform = ""; }
    scroll(true);
  };
  const tap = async (k: string | number | undefined, my: number) => {
    const e = q(k); if (!e) return;
    const a = e.getBoundingClientRect(), b = st.getBoundingClientRect();
    fg.style.left = ((a.left + a.width / 2 - b.left) / s) + "px"; fg.style.top = ((a.top + a.height / 2 - b.top) / s) + "px"; fg.className = "pa-fg pa-on";
    await W(420, my); fg.classList.add("pa-dn"); e.classList.add("pa-prs");
    await W(200, my); fg.classList.remove("pa-dn"); e.classList.remove("pa-prs");
    await W(160, my); fg.classList.remove("pa-on");
  };
  const toast = (t: string) => {
    tst.textContent = t; tst.classList.remove("pa-on"); void tst.offsetWidth; tst.classList.add("pa-on");
    clearTimeout(toastT); toastT = window.setTimeout(() => tst.classList.remove("pa-on"), 2300);
  };
  const run1 = async (o: Op, my: number) => {
    const [c, k, x] = o;
    if (c === "start") { if (startEl) { startEl.hidden = false; startEl.classList.add("pa-go"); } await W(1600, my); }
    else if (c === "unstart") { startEl?.classList.add("pa-out"); }
    else if (c === "tap") await tap(k, my);
    else if (c === "type") { const t = (q(k)?.textContent ?? "").trim(); comp.classList.add("pa-ty"); for (let i = 1; i <= t.length; i++) { ctx.textContent = t.slice(0, i); await W(26, my); } await W(250, my); }
    else if (c === "send") { await tap("send", my); ctx.textContent = ""; comp.classList.remove("pa-ty"); startEl?.classList.add("pa-out"); }
    else if (c === "show") show(k);
    else if (c === "hide") { const e = q(k); if (e) e.hidden = true; scroll(); }
    else if (c === "src") { const e = show(k); await W(950, my); e?.classList.add("pa-fin"); await W(200, my); }
    else if (c === "stream") { const e = show(k), ws = e ? e.querySelectorAll(".w") : []; for (let i = 0; i < ws.length; i++) { ws[i].classList.add("pa-on"); await W(40, my); } }
    else if (c === "count") { const e = show(k); if (!e) return; const ns = e.querySelectorAll<HTMLElement>("[data-n]"); await W(60, my); e.classList.add("pa-go"); for (let i = 1; i <= 16; i++) { ns.forEach((n) => { n.textContent = fmt(n, i / 16); }); await W(40, my); } }
    else if (c === "pick") { const b = q(`${k}c${x}`); b?.classList.add("pa-ld"); await W(600, my); b?.classList.remove("pa-ld"); b?.classList.add("pa-pk"); q(k)?.classList.add("pa-fin"); }
    else if (c === "cls") { q(k)?.classList.add(String(x)); }
    else if (c === "toast") toast(String(k));
    else if (c === "nopen") { if (note && nin) { nin.style.transition = "none"; nin.style.transform = ""; note.classList.add("pa-on"); } }
    else if (c === "nscroll") { if (nin) { const mx = Math.max(0, nin.scrollHeight - (nin.parentElement?.clientHeight ?? 0)); nin.style.transition = ""; nin.style.transform = `translateY(${-Math.min(Number(k), mx)}px)`; } }
    else if (c === "nclose") { note?.classList.remove("pa-on"); }
    else if (c === "wait") await W(Number(k), my);
  };
  // final state of an op (chapter jumps, reduced motion)
  const fin1 = (o: Op) => {
    const [c, k, x] = o;
    if (c === "unstart" || c === "send") { if (startEl) startEl.hidden = true; }
    else if (c === "show" || c === "src" || c === "stream" || c === "count") {
      const e = show(k, true); if (!e) return;
      if (c === "src") e.classList.add("pa-fin");
      if (c === "stream") e.querySelectorAll(".w").forEach((w) => w.classList.add("pa-on"));
      if (c === "count") { e.classList.add("pa-go"); e.querySelectorAll<HTMLElement>("[data-n]").forEach((n) => { n.textContent = fmt(n, 1); }); }
    }
    else if (c === "hide") { const e = q(k); if (e) e.hidden = true; }
    else if (c === "pick") { q(`${k}c${x}`)?.classList.add("pa-pk"); q(k)?.classList.add("pa-fin"); }
    else if (c === "cls") { q(k)?.classList.add(String(x)); }
    else if (c === "start" && startEl) startEl.classList.add("pa-go");
  };

  P.play = async (ch = 0) => {
    if (dead) return;
    const my = ++tok; reset();
    const from = chs[ch] || 0;
    for (let i = 0; i < from; i++) fin1(ops[i]);
    scroll(true); el = 0;
    if (prefersReducedMotion()) { const to = ch + 1 < chs.length ? chs[ch + 1] : ops.length; for (let i = from; i < to; i++) fin1(ops[i]); scroll(true); return; }
    try {
      for (let i = from; i < ops.length; i++) {
        const o = ops[i];
        if (o[0] === "chap") { if (o[1] !== ch) { ch = Number(o[1]); el = 0; P.onChap?.(ch); } continue; }
        await run1(o, my);
      }
      await W(2200, my); P.onEnd?.();
    } catch (e) { if (e !== CANCEL) console.error(e); }
  };
  P.stop = () => { tok++; };
  P.show0 = () => { reset(); startEl?.classList.add("pa-go"); };

  const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; }, { threshold: .25 });
  io.observe(root);

  P.destroy = () => {
    dead = true; tok++;
    P.onProg = P.onChap = P.onEnd = null;
    timers.forEach((t) => clearTimeout(t)); timers.clear(); clearTimeout(toastT);
    io.disconnect(); ro.disconnect();
  };
  return P;
}

/** Projects case: chapter texts (.pmx-tx[data-a]) / optional .pa-step buttons follow one looping chat. */
export function startPaPmt(w: HTMLElement): () => void {
  const pac = w.querySelector<HTMLElement>(".pac");
  if (!pac) return () => {};
  const P = createPaPlayer(pac), S = [...w.querySelectorAll<HTMLElement>(".pa-step")], T = [...w.querySelectorAll<HTMLElement>(".pmx-tx")];
  let cur = 0;
  const mark = (i: number) => {
    cur = i;
    S.forEach((b, j) => { b.classList.toggle("pa-son", j === i); b.classList.toggle("pa-sdn", j < i); b.style.setProperty("--p", j < i ? "1" : "0"); });
    T.forEach((e) => e.classList.toggle("pa-son", +(e.dataset.a ?? -1) === i));
  };
  P.onChap = mark;
  P.onProg = (el) => { S[cur]?.style.setProperty("--p", String(Math.min(1, el / P.dur[cur]))); };
  P.onEnd = () => { mark(0); void P.play(0); };
  const clicks = S.map((b, i) => { const f = () => { mark(i); void P.play(i); }; b.addEventListener("click", f); return f; });
  P.show0();
  let on = false;
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting && !on) { on = true; io.disconnect(); mark(0); void P.play(0); } }, { threshold: .3 });
  io.observe(w);
  return () => { io.disconnect(); S.forEach((b, i) => b.removeEventListener("click", clicks[i])); P.destroy(); };
}

/** AI landing: five agent phones (.xv-stk > [data-a]); the segment buttons follow the chat and auto-advance. */
export function startPaSeg(w: HTMLElement): () => void {
  const roots = [...w.querySelectorAll<HTMLElement>(".xv-stk > [data-a]")];
  const Ps = roots.flatMap((r) => { const pac = r.querySelector<HTMLElement>(".pac"); return pac ? [createPaPlayer(pac)] : []; });
  const B = [...w.querySelectorAll<HTMLElement>(".xv-sg button")];
  if (!Ps.length) return () => {};
  const items = () => w.querySelectorAll<HTMLElement>("[data-a]");
  const set = (i: number) => {
    items().forEach((e) => e.classList.remove("on")); void w.offsetWidth;
    items().forEach((e) => { if (+(e.dataset.a ?? -1) === i) e.classList.add("on"); });
    B.forEach((b) => b.style.setProperty("--p", "0"));
    Ps.forEach((p, j) => { if (j !== i) p.stop(); });
    const P = Ps[i];
    P.onProg = (el) => { B[i]?.style.setProperty("--p", String(Math.min(1, el / P.total))); };
    P.onEnd = () => set((i + 1) % Ps.length);
    void P.play(0);
  };
  const clicks = B.map((b) => { const f = () => set(+(b.dataset.a ?? 0)); b.addEventListener("click", f); return f; });
  Ps.forEach((p) => p.show0());
  let on = false;
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting && !on) { on = true; io.disconnect(); set(0); } }, { threshold: .3 });
  io.observe(w);
  items().forEach((e) => { if (+(e.dataset.a ?? -1) === 0) e.classList.add("on"); });
  return () => { io.disconnect(); B.forEach((b, i) => b.removeEventListener("click", clicks[i])); Ps.forEach((p) => p.destroy()); };
}
