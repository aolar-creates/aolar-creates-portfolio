"use client";

import { useEffect, useRef, useState } from "react";
import { Ix } from "@/components/ui/iconsax";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import type { RouterExample } from "@/types/ai-landing";
import { AskBar, DarvisSpark } from "./parts";

/*
  Router phone (app.js 1787–1803): while the section is visible, a request
  arrives, the router "tries" the agents (icons light up in turn), picks one
  (~1 s), the agent types and answers. Loops through the examples.
  Reduced motion: the finished first exchange is shown, without the loop.
*/

const AGI = ["MagicStar", "TaskSquare", "Chart", "Wallet2", "Folder2"];

type Item =
  | { id: number; kind: "u"; text: string }
  | { id: number; kind: "pick"; hv: number; pick: number }
  | { id: number; kind: "ty" }
  | { id: number; kind: "b"; name: string; text: string };

interface Labels {
  chat: string;
  done: string;
  ask: string;
  picking: string;
  sec: string;
}

export function RouterPhone({ examples, names, labels }: { examples: RouterExample[]; names: string[]; labels: Labels }) {
  const [log, setLog] = useState<Item[]>([]);
  const [sub, setSub] = useState(labels.chat);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<HTMLDivElement>(null);
  const scrRef = useRef<HTMLDivElement>(null);
  const rm = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current, st = stRef.current, scr = scrRef.current;
    const sec = wrap?.closest("section");
    if (!wrap || !st || !scr || !sec) return;
    const fit = () => {
      if (scr.offsetWidth) st.style.setProperty("--s", String(scr.offsetWidth / 390));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(sec);
    fit();

    let alive = true, vis = false, n = 0, uid = 0;
    const timers = new Set<number>();
    const W = (ms: number) =>
      new Promise<void>((r) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          r();
        }, ms);
        timers.add(id);
      });
    const io = new IntersectionObserver((es) => (vis = es[0].isIntersecting), { threshold: 0.25 });
    io.observe(sec);

    const add = (it: Item) => setLog((l) => [...l, it]);
    const patchPick = (id: number, p: Partial<{ hv: number; pick: number }>) =>
      setLog((l) => l.map((x) => (x.id === id && x.kind === "pick" ? { ...x, ...p } : x)));

    if (!rm)
      void (async () => {
        while (alive) {
          if (!vis || document.hidden) {
            await W(400);
            continue;
          }
          const [k, q, a] = examples[n++ % examples.length], name = names[k];
          setLog([]);
          setSub(labels.chat);
          await W(400);
          if (!alive) return;
          add({ id: ++uid, kind: "u", text: q });
          await W(600);
          if (!alive) return;
          const pid = ++uid;
          add({ id: pid, kind: "pick", hv: -1, pick: -1 });
          for (let s2 = 0; s2 < 7; s2++) {
            patchPick(pid, { hv: s2 % 5 });
            await W(120);
            if (!alive) return;
          }
          patchPick(pid, { hv: -1, pick: k });
          setSub(name);
          await W(650);
          if (!alive) return;
          const tid = ++uid;
          add({ id: tid, kind: "ty" });
          await W(800);
          if (!alive) return;
          setLog((l) => l.filter((x) => x.id !== tid));
          add({ id: ++uid, kind: "b", name, text: a });
          await W(3200);
        }
      })();

    return () => {
      alive = false;
      ro.disconnect();
      io.disconnect();
      timers.forEach((id) => clearTimeout(id));
    };
  }, [examples, names, labels.chat, rm]);

  // reduced motion: the finished first exchange, no loop
  const [k0, q0, a0] = examples[0];
  const items: Item[] = rm
    ? [
        { id: 1, kind: "u", text: q0 },
        { id: 2, kind: "pick", hv: -1, pick: k0 },
        { id: 3, kind: "b", name: names[k0], text: a0 },
      ]
    : log;

  return (
    <div className="xrt-wrap" ref={wrapRef}>
      <div className="xrt-ph" data-b="2">
        <i className="xrt-fx" aria-hidden="true">
          <b />
          <b />
          <b />
        </i>
        <div className="xc-pf">
          <i className="xc-is" />
          <div className="xc-scr" ref={scrRef}>
            <div className="xc-st xrt-st" ref={stRef}>
              <header className="xc-hd">
                <span>
                  <b>Darvis</b>
                  <small className="xrt-sub">{rm ? names[k0] : sub}</small>
                </span>
                <em>{labels.done}</em>
              </header>
              <div className="xc-log xrt-log" aria-live="off">
                {items.map((it) => {
                  if (it.kind === "u")
                    return (
                      <div className="xc-u xc-rise" key={it.id}>
                        {it.text}
                      </div>
                    );
                  if (it.kind === "ty")
                    return (
                      <div className="xc-ty xc-rise" key={it.id}>
                        <i />
                        <i />
                        <i />
                      </div>
                    );
                  if (it.kind === "b")
                    return (
                      <div className="xc-b xc-rise" key={it.id}>
                        <div className="xc-bn">
                          <DarvisSpark size={14} />
                          {it.name}
                        </div>
                        <div className="xc-bt">{it.text}</div>
                      </div>
                    );
                  const done = it.pick >= 0;
                  return (
                    <div className={done ? "xrt-pick xc-rise done" : "xrt-pick xc-rise"} key={it.id}>
                      <span className="xrt-ai">
                        <DarvisSpark size={14} />
                        {done ? `${names[it.pick]} · ~1 ${labels.sec}` : labels.picking}
                      </span>
                      <span className="xrt-ics">
                        {AGI.map((g, i) => (
                          <i data-i={i} key={g} className={done ? (i === it.pick ? "on" : "off") : i === it.hv ? "hv" : undefined}>
                            <Ix name={g} size={15} />
                          </i>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </div>
              <AskBar cls="xc-cmp xap" inner="div" label={labels.ask} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
