"use client";

import { useRouter } from "next/navigation";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Clock } from "@/components/ui/clock";
import { prefersReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { makeConfetti, matchIntent, typingDelay, type ConfettiPiece } from "@/lib/engines/phone-chat";
import { startPlaceholderRotation } from "@/lib/engines/phone-placeholder";
import { attachPhoneTilt } from "@/lib/engines/phone-tilt";
import type { PhoneAnswerKey, PhoneAppProps } from "@/types/home";
import { PhoneIcon } from "./phone-icons";

/*
  Hero phone tile: the «Знакомство с Алиной» mini app (original `phoneView`,
  variant 11: greeting + checklist, chat with scripted answers, rotating hint,
  confetti and pointer tilt).
*/

type Msg = { kind: "me"; text: string; intent: PhoneAnswerKey } | { kind: "think" } | { kind: "ai"; node: ReactNode };

/*
  Survives client navigations (e.g. RU ⇄ EN), like the original module state:
  ticked tasks stay ticked and the entrance animation is not replayed.
*/
const store: { done: boolean[] | null; seen: boolean } = { done: null, seen: false };
const markSeen = () => {
  store.seen = true;
};
const saveDone = (done: boolean[]) => {
  store.done = done;
};

export function PhoneTile(props: PhoneAppProps) {
  const { ini, title, sub, doneSub, tasks, questions, rotate, placeholder, keys, answers, labels } = props;
  const router = useRouter();
  const N = tasks.length;

  const [log, setLog] = useState<Msg[]>([]);
  const [done, setDone] = useState<boolean[]>(() => store.done ?? tasks.map(() => false));
  const [first, setFirst] = useState(() => !store.seen);
  const [bursts, setBursts] = useState<{ id: number; pieces: ConfettiPiece[] }[]>([]);

  const tileRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const tphRef = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);
  const burstId = useRef(0);
  const focusAfter = useRef(false);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
  };

  useEffect(() => {
    markSeen();
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    saveDone(done);
  }, [done]);

  useEffect(() => {
    const tile = tileRef.current;
    return tile ? attachPhoneTilt(tile) : undefined;
  }, []);

  useEffect(() => {
    const el = tphRef.current;
    return el ? startPlaceholderRotation(el, rotate) : undefined;
  }, [rotate]);

  // After every chat update: keep the log scrolled to the end, refocus the input after a typed question.
  useLayoutEffect(() => {
    const lg = logRef.current;
    if (lg) lg.scrollTop = lg.scrollHeight;
    if (focusAfter.current) inputRef.current?.focus({ preventScroll: true });
  }, [log]);

  const confetti = () => {
    if (prefersReducedMotion()) return;
    const id = ++burstId.current;
    setBursts((b) => [...b, { id, pieces: makeConfetti() }]);
    later(() => setBursts((b) => b.filter((x) => x.id !== id)), 3400);
  };

  const ask = (text: string, intent: PhoneAnswerKey, focus = false) => {
    if (busy.current) return;
    busy.current = true;
    focusAfter.current = focus;
    setFirst(false);
    setLog((l) => [...l, { kind: "me", text, intent }, { kind: "think" }]);
    later(() => {
      busy.current = false;
      setLog((l) => [...l.slice(0, -1), { kind: "ai", node: answers[intent] }]);
    }, typingDelay());
  };

  const setTask = (i: number, value: (was: boolean) => boolean) => {
    const wasAll = done.every(Boolean);
    const next = done.map((d, j) => (j === i ? value(d) : d));
    setFirst(false);
    setDone(next);
    if (!wasAll && next.every(Boolean)) confetti();
  };

  const openTask = (i: number) => {
    setTask(i, () => true);
    const h = tasks[i].href;
    if (!h) return;
    if (/^(mailto:|https?:)/.test(h)) window.open(h, h.startsWith("mailto:") ? "_self" : "_blank", "noopener");
    else router.push(h);
  };

  const onTaskKey = (e: KeyboardEvent<HTMLDivElement>, i: number) => {
    if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    openTask(i);
  };

  const back = () => {
    if (busy.current) return;
    focusAfter.current = false;
    setFirst(false);
    setLog([]);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = inputRef.current;
    let v = input?.value.trim() ?? "";
    if (!v) v = tphRef.current?.dataset.full || "";
    if (!v || busy.current) return;
    if (input) input.value = "";
    ask(v, matchIntent(v, keys) || "fallback", true);
  };

  const nd = done.filter(Boolean).length;
  const all = nd === N;
  // Heading: "\n" forces a line break; the last word is the grey accent.
  const ttlLines = title.split("\n");
  const ttlLast = ttlLines.pop() ?? "";
  const k = ttlLast.lastIndexOf(" ");
  const asked = new Set(log.filter((m) => m.kind === "me").map((m) => m.intent));
  const chips = log.length ? questions.filter((x) => !asked.has(x.intent)).slice(0, 4) : [];
  const arrow = <PhoneIcon name="arr" size={14} stroke={2.2} />;

  return (
    <section className="t phone-tile" id="phone" ref={tileRef}>
      <div className="al-dev">
        <div className="al-bz">
          <div className="al-vp">
            <div className={`al${first ? " first" : ""} alv alv11`} data-tab="0">
              <div className="al-mesh">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              <div className="al-glare"></div>
              <div className="al-sb">
                <Clock />
                <span className="al-isl"></span>
                <span className="al-sig">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
              </div>
              <div className="al-panes">
                <div className={`al-pane al-ask${log.length ? " chat" : ""}`}>
                  <div className="al-home">
                    <h3 className="al-ttl one">
                      <span className="w1">
                        {ttlLines.map((line) => (
                          <Fragment key={line}>
                            {line}
                            <br />
                          </Fragment>
                        ))}
                        {ttlLast.slice(0, k + 1)}
                        <em>{ttlLast.slice(k + 1)}</em>
                      </span>
                    </h3>
                    <p className={`al-lead${all ? " fin" : ""}`}>{all ? doneSub : sub}</p>
                    <div className="al-prog">
                      <span>{all ? labels.done : `${nd} ${labels.of} ${N}`}</span>
                      <div>
                        <i style={{ width: `${(nd / N) * 100}%` }}></i>
                      </div>
                    </div>
                    <div className="al-chk">
                      {tasks.map((task, i) => (
                        <div
                          key={i}
                          className={`al-tk${done[i] ? " done" : ""}`}
                          data-tk={i}
                          role="link"
                          tabIndex={0}
                          onClick={() => openTask(i)}
                          onKeyDown={(e) => onTaskKey(e, i)}
                        >
                          <button
                            type="button"
                            className="al-cbx"
                            data-cbx={i}
                            aria-pressed={done[i]}
                            aria-label={task.title}
                            onClick={(e) => {
                              e.stopPropagation();
                              setTask(i, (d) => !d);
                            }}
                          ></button>
                          <span>
                            <b>{task.title}</b>
                            <small>{task.sub}</small>
                          </span>
                          <em>{arrow}</em>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="al-back" data-al-back="" aria-label={labels.back} onClick={back}>
                    <PhoneIcon name="back" size={20} stroke={2.2} />
                    <span>{title.replace("\n", " ")}</span>
                  </button>
                  <div className="al-log" ref={logRef}>
                    {log.map((m, i) =>
                      m.kind === "me" ? (
                        <p key={i} className="al-me">
                          {m.text}
                        </p>
                      ) : m.kind === "think" ? (
                        <div key={i} className="al-think">
                          <span className="al-spk">
                            <PhoneIcon name="spark" size={14} stroke={2} />
                          </span>
                          <span className="al-shim">{labels.typing}</span>
                        </div>
                      ) : (
                        <div key={i} className="al-ai">
                          <span className="al-mini">{ini}</span>
                          <div className="al-bub">{m.node}</div>
                        </div>
                      ),
                    )}
                  </div>
                  <div className="al-chips">
                    {chips.map((x) => (
                      <button key={x.intent} type="button" data-q={x.intent} onClick={() => ask(x.q, x.intent)}>
                        {x.q}
                      </button>
                    ))}
                  </div>
                  <form className="al-in" data-al-form="" onSubmit={submit}>
                    <span className="al-tph" aria-hidden="true" ref={tphRef} data-full={rotate[0]}>
                      {rotate[0]}
                    </span>
                    <input ref={inputRef} type="text" name="q" autoComplete="off" placeholder={placeholder} aria-label={placeholder} />
                    <button type="submit" aria-label={labels.write}>
                      <PhoneIcon name="up" size={16} stroke={2.4} />
                    </button>
                  </form>
                </div>
              </div>
              {bursts.map((b) => (
                <div key={b.id} className="al-conf">
                  {b.pieces.map((c, j) => (
                    <i
                      key={j}
                      style={
                        {
                          left: `${c.left}%`,
                          background: c.color,
                          "--d": `${c.d}s`,
                          "--x": `${c.x}px`,
                          "--r": `${c.r}deg`,
                          "--t": `${c.t}s`,
                          borderRadius: c.round ? "50%" : undefined,
                        } as CSSProperties
                      }
                    ></i>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
