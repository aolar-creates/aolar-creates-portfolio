/*
  Live agent chat phone (PA) — port of the original paBuild() + paPhone().
  No hooks: renderable from Server Components. The markup is rendered once;
  src/lib/engines/pa-player.ts plays the `data-ops` script on it imperatively
  (mounted by <PaMount>).
*/
import type { CSSProperties, ReactNode } from "react";
import { PAI, PAU } from "@/lib/pa/icons";
import { svg, type PaNode } from "@/lib/pa/nodes";
import type { PaItem } from "@/lib/pa/scripts";
import { renderPaNode } from "./pa-node";

/** Script op: [command, ...args] (see pa-player.ts). */
export type PaOp = (string | number)[];

const icon = (src: string) => renderPaNode(svg(src));
const SPARK14 = `<svg class="pa-spk" viewBox="0 0 24 24" width="14" height="14"><path d="M12 1.8c.5 4.9 2.6 8.9 10.2 10.2-7.6 1.3-9.7 5.3-10.2 10.2-.5-4.9-2.6-8.9-10.2-10.2C9.4 10.7 11.5 6.7 12 1.8z" fill="currentColor"/></svg>`;
const BACK = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`;
const SHARE = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>`;

const cssVars = (v: Record<string, string | number>) => v as CSSProperties;

/** Agent text → word spans (.w, bold words .w.b) for the stream op (original paW). */
const paW = (s: string): ReactNode[] => {
  const out: ReactNode[] = [];
  s.split(/(\*\*.+?\*\*)/).forEach((seg, si) => {
    const m = /^\*\*(.+)\*\*$/.exec(seg), tx = m ? m[1] : seg;
    tx.split(/(\s+)/).forEach((w, wi) => {
      if (!w) return;
      out.push(/^\s+$/.test(w) ? w : <span key={`${si}.${wi}`} className={`w${m ? " b" : ""}`}>{w}</span>);
    });
  });
  return out;
};

const StatusBar = () => (
  <div className="pa-sb"><b>9:41</b><span>{icon(PAU.bars)}{icon(PAU.wifi)}{icon(PAU.bat)}</span></div>
);

/** Script items → item elements, start screen, note document and the ops list (original paBuild). */
export function paBuild(items: PaItem[]) {
  let n = 0, start: ReactNode = null, note: PaNode | null = null;
  const html: ReactNode[] = [], ops: PaOp[] = [], id = () => "k" + (n++);
  for (const it of items) {
    if (it.start) {
      const st = it.start;
      start = (
        <div className="pa-start" data-k="start">
          <h4>{st.t.split(" ").flatMap((w, i) => [i ? " " : null, <span key={i} style={cssVars({ "--i": i })}>{w}</span>])}</h4>
          <div className="pa-sugs">{st.s.map((x, i) => <div key={i} className={`pa-sug ${x[0]}`} data-k={`sug${i}`} style={cssVars({ "--i": i })}>{icon(PAI[x[0]])}<span>{x[1]}</span></div>)}</div>
        </div>
      );
      ops.push(["start"]); continue;
    }
    if (it.chap != null) { ops.push(["chap", it.chap]); continue; }
    if (it.note) { note = it.note; continue; }
    if (it.nopen) { ops.push(["tap", it.nopen], ["nopen"], ["wait", 1100]); continue; }
    if (it.nscroll != null) { ops.push(["nscroll", it.nscroll], ["wait", it.w || 1500]); continue; }
    if (it.nclose) { ops.push(["tap", "nback"], ["nclose"], ["wait", 700]); continue; }
    if (it.wait) { ops.push(["wait", it.wait]); continue; }
    if (it.toast) { ops.push(["toast", it.toast]); continue; }
    if (it.tap) { ops.push(["tap", it.tap]); continue; }
    if (it.cls) { ops.push(["cls", it.cls[0], it.cls[1]]); continue; }
    const k = it.k || id();
    if (it.u != null) {
      html.push(<div key={k} className={`pa-it pa-u${it.img ? " pa-im" : ""}`} data-k={k} hidden>{it.img ? renderPaNode(it.img) : null}{it.u ? <p>{it.u}</p> : null}</div>);
      if (it.sug != null) ops.push(["tap", "sug" + it.sug]);
      if (it.direct) { if (it.sug != null) ops.push(["unstart"]); ops.push(["show", k]); } else ops.push(["type", k], ["send"], ["show", k]);
      ops.push(["wait", 500]); continue;
    }
    if (it.src) {
      html.push(<div key={k} className="pa-it pa-src" data-k={k} hidden><i className="pa-sp"></i><i className="pa-ok">{icon(PAI.check)}</i><span>{it.src}</span><em>›</em></div>);
      ops.push(["src", k]); continue;
    }
    if (it.b) { html.push(<div key={k} className="pa-it pa-b" data-k={k} hidden>{paW(it.b)}</div>); ops.push(["stream", k], ["wait", it.w || 300]); continue; }
    if (it.dots) { html.push(<div key={k} className="pa-it pa-dots" data-k={k} hidden><i></i><i></i><i></i></div>); ops.push(["show", k], ["wait", it.dots], ["hide", k]); continue; }
    if (it.div) { html.push(<div key={k} className="pa-it pa-div" data-k={k} hidden><span>{it.div}</span></div>); ops.push(["show", k], ["wait", 450]); continue; }
    if (it.chips) {
      html.push(<div key={k} className="pa-it pa-chs" data-k={k} hidden>{it.chips.map((c, i) => <span key={i} data-k={`${k}c${i}`} className={i ? "" : "pa-pri"}>{icon(SPARK14)}{c}</span>)}</div>);
      ops.push(["show", k], ["wait", 900]); if (it.pick != null) ops.push(["tap", `${k}c${it.pick}`], ["pick", k, it.pick]); continue;
    }
    if (it.html != null) {
      html.push(<div key={k} className={`pa-it ${it.c || ""}`} data-k={k} hidden>{renderPaNode(it.html)}</div>);
      ops.push([it.count ? "count" : "show", k], ["wait", it.w || 900]); continue;
    }
  }
  return { html, start, ops, note };
}

export interface PaPhoneProps {
  /** Device width in px (screen scale = width / 390). */
  width: number;
  items: PaItem[];
  title: string;
  sub?: string;
  ru: boolean;
  /** Extra classes of the .pac root (e.g. "pa-big pa-dark"). */
  className?: string;
}

/** Phone with a scripted agent chat (original paPhone). Play it with <PaMount>. */
export function PaPhone({ width: w, items, title, sub, ru: R, className = "" }: PaPhoneProps) {
  const B = paBuild(items), r = Math.round(w * .15);
  return (
    <div className={`pac ${className}`} data-ops={JSON.stringify(B.ops)}>
      <div className="xc-pf pa-pf" style={{ width: `${w}px`, borderRadius: `${r}px` }}>
        <i className="pa-btn pa-b1"></i><i className="pa-btn pa-b2"></i><i className="pa-btn pa-b3"></i><i className="pa-btn pa-b4"></i>
        <i className="xc-is" style={{ top: `${Math.round(w * .052)}px`, height: `${Math.round(w * .072)}px` }}></i>
        <div className="xc-scr" style={{ borderRadius: `${r - 11}px` }}>
          <div className="pa-st">
            <div className="pa-log"><div className="pa-in">{B.html}</div></div>
            {B.start}
            {B.note ? (
              <div className="pa-note">
                <div className="pa-nbar">
                  <StatusBar />
                  <div className="pa-nnav"><i className="pa-ib" data-k="nback">{icon(BACK)}</i><span>{R ? "Заметки" : "Notes"}</span><i className="pa-ib">{icon(SHARE)}</i></div>
                </div>
                <div className="pa-nview"><div className="pa-nin">{renderPaNode(B.note)}</div></div>
              </div>
            ) : null}
            <header className="pa-hd">
              <StatusBar />
              <div className="pa-hr"><i className="pa-ib">{icon(PAU.menu)}</i><span><b>{title}</b>{sub ? <small>{sub}</small> : null}</span><i className="pa-ib">{icon(PAU.edit)}</i></div>
            </header>
            <div className="pa-toast"></div>
            <div className="pa-cmp">
              <div className="pa-ct"><span className="pa-plh">{R ? "Спросите что-нибудь или введите @" : "Ask anything or type @"}</span><span className="pa-ctx"></span><i className="pa-car"></i></div>
              <div className="pa-cr"><i className="pa-cb">{icon(PAU.plus)}</i><i className="pa-cb pa-cm">{icon(PAU.mic)}</i><i className="pa-cb pa-cs" data-k="send">{icon(PAU.up)}</i></div>
            </div>
            <i className="pa-home"></i><i className="pa-fg"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
