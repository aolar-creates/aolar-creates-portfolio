"use client";

import { useState, type CSSProperties } from "react";
import { Ic } from "./parts";

/* Classifier benchmark (app.js 1264–1267, 1684–1685): precision / recall tabs switch the bars. */

export interface BenchRow {
  name: string;
  p: number;
  r: number;
  /** Precision range label, e.g. "58–66". */
  pl?: string;
  win?: boolean;
}

export function AiBench({ title, lead, why, cols, rows }: { title: string; lead: string; why: string; cols: string[]; rows: BenchRow[] }) {
  const [k, setK] = useState<"p" | "r">("p");
  return (
    <section className="x-bench x-rv">
      <div className="x-bh">
        <h2>{title}.</h2>
        <p>
          {lead} <b className="x-bwhy">{why}</b>
        </p>
      </div>
      <div className="x-btabs" role="tablist">
        {cols.map((c, i) => {
          const key = i ? "r" : "p";
          return (
            <button type="button" role="tab" aria-selected={k === key} className={k === key ? "on" : ""} data-k={key} key={key} onClick={() => setK(key)}>
              {c}
            </button>
          );
        })}
      </div>
      <div className="x-brows">
        {rows.map((r) => {
          const v = k === "p" ? r.p : r.r;
          const label = `${k === "p" && r.pl ? r.pl : v}%`;
          return (
            <div className={r.win ? "x-br win" : "x-br"} data-p={r.p} data-r={r.r} data-pl={r.pl || ""} key={r.name}>
              <span className="x-bn">
                {r.win ? (
                  <i>
                    <Ic k="spark" s={13} w={2.2} />
                  </i>
                ) : (
                  <i />
                )}
                {r.name}
              </span>
              <span className="x-bt">
                <u style={{ "--w": `${v}%` } as CSSProperties} />
                <em className="x-tip">{`${r.name} · ${label}`}</em>
              </span>
              <b>{label}</b>
            </div>
          );
        })}
      </div>
    </section>
  );
}
