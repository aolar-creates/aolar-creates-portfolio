/*
  Tiny serializable markup tree for the live agent chats (PA).
  The original built chat cards as HTML strings; here they are plain data
  (no React), rendered to React elements by src/components/pa-chat/pa-node.tsx.
*/

export type PaAttrs = Record<string, string | number>;

export interface PaEl {
  /** Tag name. */
  t: string;
  /** HTML attribute names as in the original markup (class, style, data-*, stroke-width…). */
  a?: PaAttrs;
  /** Children. */
  c?: PaNode[];
  /** Static, trusted inner SVG markup (icons only). */
  raw?: string;
}

export type PaNode = string | PaEl | PaNode[];

export const h = (t: string, a?: PaAttrs | null, ...c: PaNode[]): PaEl => ({
  t,
  ...(a ? { a } : {}),
  ...(c.length ? { c } : {}),
});

const SVG_RE = /^<svg([^>]*)>([\s\S]*)<\/svg>$/;
const ATTR_RE = /([\w:-]+)="([^"]*)"/g;

/** Static SVG icon string → element node (outer <svg> attributes + raw inner markup). */
export const svg = (src: string, extra?: PaAttrs): PaEl => {
  const m = SVG_RE.exec(src.trim());
  if (!m) throw new Error("pa: bad svg");
  const a: PaAttrs = { ...extra };
  for (const [, k, v] of m[1].matchAll(ATTR_RE)) a[k] = v;
  return { t: "svg", a, raw: m[2] };
};
