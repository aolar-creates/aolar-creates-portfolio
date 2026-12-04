import { createElement, type CSSProperties, type ReactNode } from "react";
import type { PaAttrs, PaNode } from "@/lib/pa/nodes";

/** "--i:0;width:3px" → React style object (custom properties keep their names). */
export const styleObj = (s: string): CSSProperties => {
  const o: Record<string, string> = {};
  for (const d of s.split(";")) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const k = d.slice(0, i).trim(), v = d.slice(i + 1).trim();
    o[k.startsWith("--") ? k : k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v;
  }
  return o as CSSProperties;
};

const props = (a: PaAttrs | undefined, key?: string | number) => {
  const p: Record<string, unknown> = key == null ? {} : { key };
  if (!a) return p;
  for (const [k, v] of Object.entries(a)) {
    if (k === "class") p.className = v;
    else if (k === "style") p.style = styleObj(String(v));
    else if (k.startsWith("data-") || k.startsWith("aria-")) p[k] = v;
    else p[k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v;
  }
  return p;
};

/** Renders a PaNode tree (see src/lib/pa/nodes.ts) as React elements. */
export function renderPaNode(n: PaNode, key?: string | number): ReactNode {
  if (typeof n === "string") return n;
  if (Array.isArray(n)) return n.map((x, i) => renderPaNode(x, i));
  const p = props(n.a, key);
  // Static, trusted icon markup only (verbatim SVG paths of the original).
  if (n.raw != null) return createElement(n.t, { ...p, dangerouslySetInnerHTML: { __html: n.raw } });
  return createElement(n.t, p, ...(n.c ?? []).map((x, i) => renderPaNode(x, i)));
}
