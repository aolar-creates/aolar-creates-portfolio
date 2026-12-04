import { Fragment, type ReactNode } from "react";
import { fn } from "@/lib/rich-text";
import { vars } from "./style";

/*
  Small inline-markup helpers used only on the case pages (React versions of
  the inline `.replace()` chains of the original renderCase()).
*/

/** `[[x]]` → selection mark, `**x**` → strong (original: `sel()` + the bold replace). */
export function selMd(s: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of s.matchAll(/\[\[(.+?)\]\]|\*\*(.+?)\*\*/g)) {
    const i = m.index ?? 0;
    if (i > last) out.push(s.slice(last, i));
    out.push(
      m[1] !== undefined ? (
        <mark key={k++} className="sel">
          {m[1]}
        </mark>
      ) : (
        <strong key={k++}>{m[2]}</strong>
      ),
    );
    last = i + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out.map((n, i) => <Fragment key={i}>{n}</Fragment>);
}

/** Number with a styled en dash (`<em class="ndash">–</em>`). */
export function num(value: string): ReactNode {
  const parts = value.split("–");
  return parts.map((p, i) => (
    <Fragment key={i}>
      {i > 0 && <em className="ndash">–</em>}
      {p}
    </Fragment>
  ));
}

/** Words wrapped in `<span style="--w:i">` joined by spaces (original `wds()` / `mw()`). */
export function words(s: string): ReactNode {
  return s.split(" ").map((w, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span style={vars({ "--w": i })}>{w}</span>
    </Fragment>
  ));
}

/** Text split into `.rw` words for the scroll-driven reveal (`[data-reveal]`). */
export function revealWords(s: string): ReactNode {
  return s.split(/(\s+)/).map((w, i) =>
    /^\s+$/.test(w) ? w : w ? (
      <span key={i} className="rw">
        {w}
      </span>
    ) : null,
  );
}

/** `"a | b"` heading label for the table of contents: first part without a trailing dot. */
export const navLabel = (s: string) => s.split("|")[0].replace(/\.$/, "");

export { fn };
