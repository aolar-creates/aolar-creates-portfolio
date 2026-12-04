"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Ix, IXM } from "@/components/ui/iconsax";
import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";
import type { QuickScenario } from "@/types/ai-landing";

/*
  «One field» demo (app.js 1686–1699): scenario tabs → the phrase types itself
  (32 ms/char) → the agent tag appears → structured fields fill in one by one.
  Starts when the card is 40% visible and auto-advances every 6.5 s while on
  screen; a tab click stops the auto-advance. Reduced motion: the phrase and the
  fields appear at once and there is no auto-advance.
*/

interface State {
  k: number;
  typed: string;
  ag: string;
  fields: number;
  done: boolean;
  started: boolean;
}

const fileExt = (f: string) => (f.split(".").pop() || "").toLowerCase();

export function QuickDemo({ head, scenarios, children }: { head: ReactNode; scenarios: QuickScenario[]; children: ReactNode }) {
  const [st, setSt] = useState<State>({ k: 0, typed: "", ag: "", fields: 0, done: false, started: false });
  const cardRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<(k: number) => void>(() => {});
  const stopAutoRef = useRef<() => void>(() => {});

  useEffect(() => {
    const qc = cardRef.current;
    if (!qc) return;
    const rm = prefersReducedMotion();
    const timers = new Set<number>();
    let run = 0, qi = 0, auto = 0, alive = true;
    const w = (ms: number) =>
      new Promise<void>((r) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          r();
        }, ms);
        timers.add(id);
      });

    const play = async (k: number) => {
      const id = ++run, q = scenarios[k];
      qi = k;
      const ok = () => alive && id === run;
      setSt({ k, typed: rm ? q.say : "", ag: "…", fields: 0, done: false, started: true });
      if (!rm) {
        const chars = Array.from(q.say);
        for (let n = 1; n <= chars.length; n++) {
          if (!ok()) return;
          const typed = chars.slice(0, n).join("");
          setSt((s) => ({ ...s, typed }));
          await w(32);
        }
      }
      await w(260);
      if (!ok()) return;
      setSt((s) => ({ ...s, ag: q.ag }));
      for (let n = 1; n <= q.f.length; n++) {
        if (!ok()) return;
        setSt((s) => ({ ...s, fields: n }));
        await w(rm ? 0 : 170);
      }
      if (!ok()) return;
      setSt((s) => ({ ...s, done: true }));
    };
    playRef.current = (k) => void play(k);
    stopAutoRef.current = () => clearInterval(auto);

    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        void play(0);
        if (!rm)
          auto = window.setInterval(() => {
            const r = qc.getBoundingClientRect();
            if (r.top < innerHeight && r.bottom > 0) void play((qi + 1) % scenarios.length);
          }, 6500);
      },
      { threshold: 0.4 },
    );
    io.observe(qc);
    return () => {
      alive = false;
      io.disconnect();
      clearInterval(auto);
      timers.forEach((id) => clearTimeout(id));
    };
  }, [scenarios]);

  const q = scenarios[st.k];
  const files = st.started && q.file ? ([] as string[]).concat(q.file) : [];

  return (
    <section className="x-quick x-rv" id="c-x1">
      <div className="x-qgrid" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i className="hl" />
      </div>
      <div className="x-qh">
        {head}
        <div className="x-qtabs" role="tablist">
          {scenarios.map((s, k) => (
            <button
              key={s.tab}
              type="button"
              role="tab"
              aria-selected={st.started ? k === st.k : k === 0}
              className={(st.started ? k === st.k : k === 0) ? "on" : ""}
              data-q={k}
              onClick={() => {
                stopAutoRef.current();
                playRef.current(k);
              }}
            >
              {s.tab}
            </button>
          ))}
        </div>
      </div>
      <div className={st.done ? "x-qc done" : "x-qc"} ref={cardRef}>
        <div className="x-qtop">
          <span className="x-qtag">
            <Ix name="MagicStar" size={13} />
            <b className="x-qag">{st.ag}</b>
          </span>
          <span className={files.length ? "x-qfile on" : "x-qfile"}>
            {files.map((f) => (
              <span key={f} className={`x-qfc ${fileExt(f)}`}>
                <Ix name="DocumentText" size={13} />
                {f}
              </span>
            ))}
          </span>
          <span className="x-qx">×</span>
        </div>
        <div className="x-qin">
          <i>
            <Ix name="Add" size={16} />
          </i>
          <span className="x-qt">{st.typed}</span>
          <u />
        </div>
        <div className="x-qf">
          {q.f.slice(0, st.fields).map(([ik, a, b]) => (
            <div className="x-qr" key={`${st.k}-${a}`}>
              <Ix name={IXM[ik] || "MagicStar"} size={16} />
              <small>{a}</small>
              <b>{b}</b>
            </div>
          ))}
        </div>
        <div className="x-qbot">
          <span className="x-qicons">
            {["Calendar", "Profile2User", "DocumentText", "MessageText", "MagicStar"].map((k) => (
              <Ix key={k} name={k} size={17} />
            ))}
          </span>
          <b className="x-qbtn">{st.started ? q.btn : ""}</b>
        </div>
      </div>
      {children}
    </section>
  );
}
