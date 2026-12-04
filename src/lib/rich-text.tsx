import { Fragment, type ReactNode } from "react";

/**
 * Lightweight inline markup used in the portfolio copy (ported 1:1 from the
 * original artifact's string helpers, but producing React nodes instead of HTML):
 *
 *   *word*      → hl()      <mark class="hl">       (hero positioning)
 *   *word*      → accent()  <i> / <em>              (case headlines)
 *   [[text]]    → sel()     <mark class="sel">      ("text selected with a cursor")
 *   **text**    → md()      <strong>
 *   a | b       → bh()      a <span>b</span>        (two-tone headings)
 *   [1][2]      → fn()      footnote markers are removed (+ sel())
 */

type Render = (inner: string, key: number) => ReactNode;

function splitBy(text: string, pattern: RegExp, render: Render): ReactNode {
  const re = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g");
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(render(m[1], k++));
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  if (out.length === 1 && typeof out[0] === "string") return out[0];
  return out.map((n, i) => <Fragment key={i}>{n}</Fragment>);
}

/** `*word*` → gradient highlight. */
export const hl = (s: string): ReactNode =>
  splitBy(s, /\*(.+?)\*/g, (x, k) => (
    <mark key={k} className="hl">
      {x}
    </mark>
  ));

/** `[[text]]` → text that looks selected with a cursor. */
export const sel = (s: string): ReactNode =>
  splitBy(String(s), /\[\[(.+?)\]\]/g, (x, k) => (
    <mark key={k} className="sel">
      {x}
    </mark>
  ));

/** Removes footnote markers like ` [1][2]`. */
export const stripFootnotes = (s: string) => String(s).replace(/\s*(\[\d+\])+/g, "");

/** `sel()` with footnote markers removed. */
export const fn = (s: string): ReactNode => sel(stripFootnotes(s));

/** `**text**` → <strong>. */
export const md = (s: string): ReactNode =>
  splitBy(String(s), /\*\*(.+?)\*\*/g, (x, k) => <strong key={k}>{x}</strong>);

/** `*word*` → <i> (or another tag) accent used in case headlines. */
export const accent = (s: string, Tag: "i" | "em" = "i"): ReactNode =>
  splitBy(String(s), /\*([^*]+)\*/g, (x, k) => <Tag key={k}>{x}</Tag>);

/** `first | second` → `first <span>second</span>`. */
export const bh = (s: string): ReactNode => {
  const [a, b] = String(s).split("|");
  return b ? (
    <>
      {a.trim()} <span>{b.trim()}</span>
    </>
  ) : (
    a.trim()
  );
};

/** Removes all `*` markers. */
export const plain = (s: string) => String(s).replace(/\*/g, "");
